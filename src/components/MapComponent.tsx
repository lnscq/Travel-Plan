import { useState, useEffect } from "react";
import { OutputResult } from "../schema/output";

interface MapComponentProps {
  result: OutputResult;
}

// 模拟地点坐标数据（实际项目中可通过地图API的地理编码获取）
const mockCoordinates: Record<string, [number, number]> = {
  "北京": [116.4074, 39.9042],
  "上海": [121.4737, 31.2304],
  "广州": [113.2644, 23.1291],
  "深圳": [114.0579, 22.5431],
  "杭州": [120.1551, 30.2741],
  "成都": [104.0668, 30.5728],
  "西安": [108.9398, 34.3416],
  "重庆": [106.5516, 29.5630],
  "武汉": [114.3055, 30.5928],
  "南京": [118.7969, 32.0603]
};

export const MapComponent: React.FC<MapComponentProps> = ({ result }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [iframeSrcDoc, setIframeSrcDoc] = useState<string>("");

  useEffect(() => {
    setIsLoading(true);

    // 提取行程中的城市/地点
    const locations = result.itinerary.flatMap(day =>
      day.activities.map(activity => {
        // 简单提取地点名称（实际项目中可通过NLP或正则匹配）
        const locationMatch = activity.description.match(/[\u4e00-\u9fa5]+(?:市|区|县|镇|村)/);
        return locationMatch ? locationMatch[0] : "未知地点";
      })
    ).filter((location, index, self) => self.indexOf(location) === index); // 去重

    // 生成路线坐标
    const coordinates = locations
      .map(location => mockCoordinates[location] || [116.4074, 39.9042])
      .filter(Boolean);

    // 生成iframe内容
    const iframeContent = `
      <!DOCTYPE html>
      <html lang="zh-CN">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>地图</title>
        <style>
          body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }
          #map-container {
            width: 100%;
            height: 100%;
          }
          .loading {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: rgba(255, 255, 255, 0.8);
            z-index: 100;
          }
          .loading-spinner {
            width: 48px;
            height: 48px;
            border: 4px solid rgba(74, 144, 226, 0.2);
            border-top: 4px solid #4a90e2;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        </style>
      </head>
      <body>
        <div class="loading" id="loading">
          <div class="loading-spinner"></div>
        </div>
        <div id="map-container"></div>
        <script src="https://webapi.amap.com/maps?v=2.0&key=50c5d4a9ddb26188638222b3098d53fb&plugin=AMap.Polyline,AMap.Marker,AMap.InfoWindow"></script>
        <script>
          // 地图初始化
          window.onload = function() {
            try {
              // 检查AMap是否加载成功
              if (typeof AMap === 'undefined') {
                throw new Error('地图API加载失败');
              }
              
              const map = new AMap.Map('map-container', {
                zoom: 10,
                center: [116.4074, 39.9042],
                mapStyle: "amap://styles/natural",
                viewMode: "3D",
                resizeEnable: true
              });

              // 动态数据
              const coordinates = ${JSON.stringify(coordinates).replace(/`/g, '\`')};
              const locations = ${JSON.stringify(locations).replace(/`/g, '\`')};

              if (coordinates && coordinates.length > 0) {
                // 设置地图中心点
                map.setCenter(coordinates[0]);

                // 绘制路线
                const polyline = new AMap.Polyline({
                  path: coordinates,
                  strokeColor: "#1890ff",
                  strokeWeight: 6,
                  strokeOpacity: 0.8,
                  lineJoin: "round",
                  lineCap: "round"
                });
                map.add(polyline);

                // 添加标记点
                coordinates.forEach(function(coord, index) {
                  try {
                    // 创建图标
                    const icon = new AMap.Icon({
                      size: new AMap.Size(32, 32),
                      image: "https://picsum.photos/32/32?random=" + index,
                      imageSize: new AMap.Size(32, 32)
                    });
                    
                    const marker = new AMap.Marker({
                      position: coord,
                      map: map,
                      icon: icon,
                      title: locations[index] || '未知地点'
                    });

                    // 添加信息窗口
                    const infoWindow = new AMap.InfoWindow({
                      content: '<div style="padding: 10px;"><h4>' + (locations[index] || '未知地点') + '</h4><p>第' + (index + 1) + '站</p></div>',
                      offset: new AMap.Pixel(0, -30)
                    });

                    marker.on("click", function() {
                      infoWindow.open(map, marker.getPosition());
                    });
                  } catch (markerError) {
                    console.error('创建标记点失败:', markerError);
                  }
                });

                // 调整地图视野以显示完整路线
                setTimeout(function() {
                  try {
                    map.setFitView([polyline].concat(map.getAllOverlays("marker")));
                  } catch (fitError) {
                    console.error('调整视野失败:', fitError);
                  }
                }, 500);
              } else {
                // 没有坐标数据，显示默认地图
                console.log('没有坐标数据，显示默认地图');
              }

              // 隐藏加载动画
              setTimeout(function() {
                const loading = document.getElementById('loading');
                if (loading) {
                  loading.style.display = 'none';
                }
              }, 1000);
            } catch (error) {
              console.error('地图初始化失败:', error);
              // 显示错误信息
              const loading = document.getElementById('loading');
              if (loading) {
                loading.innerHTML = '<div style="text-align: center;"><p>地图加载失败</p><p style="font-size: 12px; color: #666;">错误: ' + error.message + '</p></div>';
              }
            }
          };
        </script>
      </body>
      </html>
    `;
    
    setIframeSrcDoc(iframeContent);
    setIsLoading(false);
  }, [result]);

  return (
    <div className="map-component">
      <div className="map-header">
        <h3>旅行路线地图</h3>
        {isLoading && <div className="loading-spinner"></div>}
      </div>
      
      {/* 使用iframe完全隔离地图组件 */}
      <div className="map-container" style={{ height: "400px", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)" }}>
        <iframe
          srcDoc={iframeSrcDoc}
          width="100%"
          height="100%"
          frameBorder="0"
          title="旅行路线地图"
          style={{ border: "none", width: "100%", height: "100%" }}
        />
      </div>
      
      <div className="map-footer">
        <p className="map-note">* 地图路线基于行程规划生成，实际路线请以导航软件为准</p>
      </div>
    </div>
  );
};