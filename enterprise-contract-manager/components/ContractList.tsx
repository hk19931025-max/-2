import React from 'react';
import { Contract, ContractStatus } from '../types';

const contracts: Contract[] = [
  { id: 'CNT-2024-001', name: '智慧园区网络建设项目', partner: '万科物业服务有限公司', amount: 1250000, progress: 85, status: ContractStatus.APPROVED, date: '2024-03-15', type: '建设工程' },
  { id: 'CNT-2024-002', name: '年度人力资源外包服务协议', partner: '中智集团', amount: 450000, progress: 40, status: ContractStatus.PENDING, date: '2024-03-18', type: '服务采购' },
  { id: 'CNT-2024-003', name: 'AI算力服务器采购', partner: '浪潮电子信息产业股份有限公司', amount: 3200000, progress: 0, status: ContractStatus.DRAFT, date: '2024-03-20', type: '设备采购' },
  { id: 'CNT-2024-004', name: '企业展厅装修设计', partner: '金螳螂装饰', amount: 880000, progress: 100, status: ContractStatus.APPROVED, date: '2024-02-10', type: '装修工程' },
  { id: 'CNT-2024-005', name: '数据安全审计服务', partner: '奇安信科技', amount: 280000, progress: 10, status: ContractStatus.REJECTED, date: '2024-03-19', type: '专业服务' },
];

const getStatusColor = (status: ContractStatus) => {
  switch (status) {
    case ContractStatus.APPROVED: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case ContractStatus.PENDING: return 'bg-amber-100 text-amber-700 border-amber-200';
    case ContractStatus.REJECTED: return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-slate-100 text-slate-700 border-slate-200';
  }
};

const ContractList: React.FC = () => {
  return (
    <div className="p-8 w-full max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">合同台账</h2>
           <p className="text-slate-500 mt-1">管理和查询所有企业合同记录</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
          <span className="material-symbols-outlined">add</span>
          <span>新建合同</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 flex gap-3 overflow-x-auto">
            {['全部', '审批中', '执行中', '已归档'].map((filter, i) => (
                <button key={i} className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                    {filter}
                </button>
            ))}
            <div className="ml-auto flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-64">
                <span className="material-symbols-outlined text-slate-400 text-lg">search</span>
                <input type="text" placeholder="搜索合同名称、编号..." className="bg-transparent border-none text-sm focus:ring-0 w-full placeholder:text-slate-400 text-slate-700" />
            </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-900 font-bold border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">合同编号</th>
                <th className="px-6 py-4">名称</th>
                <th className="px-6 py-4">相对方</th>
                <th className="px-6 py-4">类型</th>
                <th className="px-6 py-4">金额</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4">签订日期</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contracts.map((contract) => (
                <tr key={contract.id} className="hover:bg-slate-50 group transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500 text-xs">{contract.id}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{contract.name}</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                     <div className="w-6 h-6 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold uppercase shrink-0">
                         {contract.partner.substring(0, 1)}
                     </div>
                     <span className="truncate max-w-[150px]">{contract.partner}</span>
                  </td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600 font-medium">{contract.type}</span></td>
                  <td className="px-6 py-4 text-slate-900 font-bold">¥{contract.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(contract.status)}`}>
                      {contract.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{contract.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary p-1 rounded hover:bg-slate-100 transition-colors">
                        <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">显示 1-5 共 24 条记录</span>
            <div className="flex gap-1">
                <button className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-50"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="px-3 py-1 rounded bg-primary text-white text-xs font-bold">1</button>
                <button className="px-3 py-1 rounded hover:bg-slate-100 text-slate-600 text-xs font-bold">2</button>
                <button className="px-3 py-1 rounded hover:bg-slate-100 text-slate-600 text-xs font-bold">3</button>
                <button className="p-1 rounded hover:bg-slate-100 text-slate-600"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContractList;