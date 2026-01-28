import React, { useState } from 'react';
import { analyzeContractRisks } from '../services/geminiService';

const NewApplication: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [contractText, setContractText] = useState('');

  const handleAnalyze = async () => {
    if (!contractText) return;
    setAnalyzing(true);
    setAnalysis('');
    
    // Simulate slight delay for better UX if mock
    const result = await analyzeContractRisks(contractText);
    setAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <div className="p-8 w-full max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">发起合同审批</h2>
           <p className="text-slate-500 mt-1">请填写合同关键信息并提交审核</p>
        </div>
        <div className="flex gap-3">
            <button className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors">保存草稿</button>
            <button className="px-6 py-2 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">提交申请</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">基本信息</h3>
                
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">合同名称 <span className="text-red-500">*</span></label>
                        <input type="text" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary text-sm" placeholder="例如：2024年度软件采购协议" />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">合同类型</label>
                        <select className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary text-sm text-slate-600">
                            <option>采购合同</option>
                            <option>销售合同</option>
                            <option>服务协议</option>
                            <option>保密协议</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">相对方名称</label>
                        <input type="text" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary text-sm" placeholder="输入公司全称" />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">合同金额 (CNY)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-slate-400">¥</span>
                            <input type="number" className="w-full rounded-lg border-slate-200 focus:border-primary focus:ring-primary pl-7 text-sm" placeholder="0.00" />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">合同摘要条款 <span className="text-red-500">*</span></label>
                    <textarea 
                        className="w-full h-48 rounded-lg border-slate-200 focus:border-primary focus:ring-primary text-sm p-4 leading-relaxed" 
                        placeholder="请输入合同的主要条款、付款方式、交付标准及违约责任等内容..."
                        value={contractText}
                        onChange={(e) => setContractText(e.target.value)}
                    ></textarea>
                    <p className="text-xs text-slate-400 text-right">已输入 {contractText.length} 字</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                 <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">附件上传</h3>
                 <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined">cloud_upload</span>
                    </div>
                    <p className="text-sm font-bold text-slate-700">点击上传或拖拽文件至此处</p>
                    <p className="text-xs text-slate-400 mt-1">支持 PDF, Word, Excel (最大 20MB)</p>
                 </div>
            </div>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <span className="material-symbols-outlined text-9xl">psychology</span>
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-yellow-400">auto_awesome</span>
                        <h3 className="text-lg font-bold">AI 智能风控</h3>
                    </div>
                    <p className="text-indigo-200 text-sm mb-6 leading-relaxed">
                        Gemini AI 将自动分析您的合同条款，识别潜在的法律风险、合规漏洞及不明确条款。
                    </p>
                    <button 
                        onClick={handleAnalyze}
                        disabled={analyzing || !contractText}
                        className={`w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                            analyzing 
                            ? 'bg-indigo-800 text-indigo-300 cursor-not-allowed' 
                            : 'bg-white text-indigo-900 hover:bg-indigo-50 shadow-lg'
                        }`}
                    >
                        {analyzing ? (
                            <><span className="material-symbols-outlined animate-spin text-lg">sync</span> 分析中...</>
                        ) : (
                            <><span className="material-symbols-outlined text-lg">search_check</span> 开始风险审查</>
                        )}
                    </button>
                </div>
            </div>

            {analysis && (
                <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 animate-fade-in">
                    <h4 className="text-orange-800 font-bold flex items-center gap-2 mb-3">
                        <span className="material-symbols-outlined">warning</span>
                        风险评估报告
                    </h4>
                    <div className="text-sm text-orange-900/80 leading-relaxed whitespace-pre-wrap">
                        {analysis}
                    </div>
                </div>
            )}

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 text-sm">审批流程预览</h4>
                <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                    {[
                        { title: '发起申请', name: '张经理', status: 'current' },
                        { title: '部门审核', name: '李总监', status: 'pending' },
                        { title: '法务审核', name: '王律师', status: 'pending' },
                        { title: '财务核准', name: '赵财务', status: 'pending' },
                    ].map((step, i) => (
                        <div key={i} className="relative pl-8">
                            <div className={`absolute left-0 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center bg-white ${
                                i === 0 ? 'border-primary' : 'border-slate-300'
                            }`}>
                                {i === 0 && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                            </div>
                            <p className="text-xs text-slate-500 font-medium mb-0.5">{step.title}</p>
                            <p className={`text-sm font-bold ${i === 0 ? 'text-slate-900' : 'text-slate-400'}`}>{step.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default NewApplication;