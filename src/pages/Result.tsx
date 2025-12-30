import React, { useRef } from "react";
import { Button } from "../components/Button";
import { Timeline } from "../components/Timeline";
import { ResultCard } from "../components/ResultCard";
import { MapComponent } from "../components/MapComponent";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { useStore } from "../store/useStore";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Result: React.FC = () => {
  const { result, isLoading, error } = useStore();
  const contentRef = useRef<HTMLDivElement>(null);
  
  // 导出PDF功能
  const exportToPdf = async () => {
    if (!contentRef.current || !result) return;
    
    try {
      // 设置PDF配置
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      // 设置PDF标题
      pdf.setFontSize(16);
      pdf.text('旅游行程规划', 20, 15);
      
      const pageHeight = pdf.internal.pageSize.height - 30; // 减去页边距
      let yPosition = 25; // 初始Y位置
      
      // 使用html2canvas将内容转换为图片
      const canvas = await html2canvas(contentRef.current, {
        scale: 2, // 提高分辨率
        useCORS: true, // 允许跨域图片
        logging: false
      });
      
      // 添加内容到PDF
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170; // A4宽度减去左右边距
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // 如果内容超过一页，添加多页
      let position = 0;
      let heightLeft = imgHeight;
      
      pdf.addImage(imgData, 'PNG', 20, yPosition, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      // 添加多页
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 20, -position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      // 保存PDF
      pdf.save(`旅游行程_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (error) {
      console.error('导出PDF失败:', error);
      alert('导出PDF失败，请重试');
    }
  };
  
  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>正在生成行程，请稍候...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div className="card">
          <div className="error-message">{error}</div>
          <Button
            variant="primary"
            onClick={() => window.location.reload()}
          >
            返回重试
          </Button>
        </div>
      </div>
    );
  }
  
  if (!result) {
    return (
      <div className="container mx-auto py-8">
        <div className="card">
          <h2>暂无结果</h2>
          <p className="text-gray-500 mb-4">请先在首页生成行程</p>
          <Button
            variant="primary"
            onClick={() => window.location.href = "/"}
          >
            返回首页
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-center mb-4">旅游行程结果</h1>
      
      {/* 导出PDF按钮 */}
      <div className="text-center mb-8">
        <Button
          variant="primary"
          size="large"
          onClick={exportToPdf}
        >
          📄 导出行程为PDF
        </Button>
      </div>
      
      {/* 主要内容，用于PDF导出 */}
      <div ref={contentRef}>
        {/* 地图可视化 */}
        <div className="card">
          <ErrorBoundary>
            <MapComponent result={result} />
          </ErrorBoundary>
        </div>
        
        {/* 预算概览和明细 */}
        <ResultCard result={result} />
        
        {/* 行程时间线 */}
        <div className="card mt-6">
          <h2>详细行程</h2>
          <Timeline itinerary={result.itinerary} />
        </div>
        
        {/* 优化建议 */}
        {result.optimizationSuggestions.length > 0 && (
          <div className="card mt-6">
            <h2>优化建议</h2>
            <ul className="suggestions-list">
              {result.optimizationSuggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      
      {/* 返回首页按钮 */}
      <div className="mt-8 text-center">
        <Button
          variant="primary"
          size="large"
          onClick={() => window.location.href = "/"}
        >
          生成新行程
        </Button>
      </div>
    </div>
  );
};

export default Result;