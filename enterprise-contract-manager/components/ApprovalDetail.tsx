import React, { useState } from 'react';
import { generateApprovalComment } from '../services/geminiService';

const ApprovalDetail: React.FC = () => {
  const [comment, setComment] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleAiSuggest = async () => {
    setGenerating(true);
    // Context simulated from the contract details visible on page
    const context = "合同：年度云服务采购协议；金额：450,000元；预算内：是；条款风险：低；法务意见：无异议。";
    const suggestion = await generateApprovalComment(context);
    setComment(suggestion);
    setGenerating(false);
  };

  return (
    <div className="p-8 w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
         <div className="flex gap-4">
             <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                 <span className="material-symbols-outlined text-2xl">pending_actions</span>
             </div>
             <div>
                 <div className="flex items-center gap-3 mb-1">
                     <h2 className="text-2xl font-black text-slate-900">审批单：CNT-2024-002</h2>
                     <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded">审批中</span>
                 </div>
                 <p className="text-slate-500">提交时间：2024-03-22 14:30 · 申请人：李思思</p>
             </div>
         </div>
         <div className="flex gap-3">
             <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-50 shadow-sm">转交</button>
             <button className="px-4 py-2 bg-red-50 border border-red-100 text-red-600 font-bold rounded-lg hover:bg-red-100 shadow-sm">驳回</button>
             <button className="px-6 py-2 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-hover">同意</button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
            {/* Contract Snapshot */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">合同详情快照</h3>
                    <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                        查看原件 <span className="material-symbols-outlined text-base">open_in_new</span>
                    </a>
                </div>
                <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-12">
                    <div>
                        <span className="text-xs text-slate-500 block mb-1">合同名称</span>
                        <span className="text-slate-900 font-bold">年度人力资源外包服务协议</span>
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 block mb-1">相对方</span>
                        <span className="text-slate-900 font-bold">中智集团</span>
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 block mb-1">合同金额</span>
                        <span className="text-2xl font-mono font-black text-slate-900">¥450,000.00</span>
                    </div>
                    <div>
                        <span className="text-xs text-slate-500 block mb-1">付款方式</span>
                        <span className="text-slate-900 font-medium">分期付款 (30% / 40% / 30%)</span>
                    </div>
                    <div className="col-span-2">
                        <span className="text-xs text-slate-500 block mb-1">备注说明</span>
                        <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                            本合同用于覆盖2024年度研发中心临时聘用人员的人事代理服务费用。费用预算已包含在年度部门预算中，相比去年同期增长5%（因人数增加）。
                        </p>
                    </div>
                </div>
            </div>

            {/* Approval Input */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800">审批意见</h3>
                    <button 
                        onClick={handleAiSuggest}
                        disabled={generating}
                        className="text-primary text-sm font-bold flex items-center gap-1 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        {generating ? (
                             <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                        ) : (
                             <span className="material-symbols-outlined text-lg">auto_awesome</span>
                        )}
                        AI 辅助生成
                    </button>
                </div>
                <textarea 
                    className="w-full h-32 rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-4 leading-relaxed mb-4 resize-none"
                    placeholder="请输入您的审批意见..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                ></textarea>
                <div className="flex items-center gap-4">
                     <label className="flex items-center gap-2 cursor-pointer">
                         <input type="checkbox" className="rounded text-primary focus:ring-primary border-slate-300" />
                         <span className="text-sm text-slate-600">抄送给上一级</span>
                     </label>
                </div>
            </div>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6">审批流程记录</h3>
                <div className="space-y-8 relative">
                    <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-slate-100"></div>
                    
                    {/* Step 1 */}
                    <div className="relative pl-10">
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center ring-4 ring-white">
                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">李思思 (发起)</p>
                            <p className="text-xs text-slate-500 mb-2">2024-03-22 14:30</p>
                            <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 border border-slate-100">
                                请领导审批，急需。
                            </div>
                        </div>
                    </div>

                     {/* Step 2 */}
                     <div className="relative pl-10">
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center ring-4 ring-white">
                             <span className="material-symbols-outlined text-sm font-bold">check</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">张明月 (部门经理)</p>
                            <p className="text-xs text-slate-500 mb-2">2024-03-22 15:45</p>
                            <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 border border-slate-100">
                                情况属实，预算充足，同意。
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative pl-10">
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center ring-4 ring-white shadow-lg shadow-primary/30">
                             <span className="material-symbols-outlined text-sm">edit</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-primary">您 (财务审核)</p>
                            <p className="text-xs text-slate-500 mb-2">当前处理中...</p>
                        </div>
                    </div>

                     {/* Step 4 */}
                     <div className="relative pl-10 opacity-50">
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center ring-4 ring-white">
                             <span className="material-symbols-outlined text-sm">hourglass_empty</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-600">刘总 (总经理)</p>
                            <p className="text-xs text-slate-500 mb-2">等待中</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalDetail;