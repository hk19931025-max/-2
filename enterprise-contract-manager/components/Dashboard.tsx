import React from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, Tooltip, XAxis, Cell, PieChart, Pie, Legend } from 'recharts';

const dataTrend = [
  { name: '1月', planned: 4000, actual: 2400 },
  { name: '2月', planned: 3000, actual: 1398 },
  { name: '3月', planned: 2000, actual: 9800 },
  { name: '4月', planned: 2780, actual: 3908 },
  { name: '5月', planned: 1890, actual: 4800 },
  { name: '6月', planned: 2390, actual: 3800 },
  { name: '7月', planned: 3490, actual: 4300 },
  { name: '8月', planned: 3000, actual: 2400 },
  { name: '9月', planned: 2000, actual: 2400 },
  { name: '10月', planned: 2780, actual: 3908 },
  { name: '11月', planned: 1890, actual: 4800 },
  { name: '12月', planned: 2390, actual: 3800 },
];

const dataPie = [
  { name: '已全部回款', value: 65, color: '#145bff' },
  { name: '部分回款', value: 20, color: '#f59e0b' },
  { name: '逾期未付', value: 15, color: '#ef4444' },
];

const overdueData = [
  { name: '智慧城市系统集成合同', client: '大唐电信科技有限公司', amount: 420000, days: 45, owner: '张明月' },
  { name: '云服务器年度租赁协议', client: '华润置地（成都）有限公司', amount: 185000, days: 32, owner: '王志华' },
  { name: 'ERP系统定制化开发', client: '顺丰速运集团', amount: 124000, days: 15, owner: '李思思' },
  { name: '办公设备采购合同', client: '成都银行股份有限公司', amount: 98500, days: 12, owner: '赵雷' },
  { name: '安全咨询年度顾问服务', client: '腾讯云（成都）分公司', amount: 54000, days: 5, owner: '马天宇' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-[1600px] mx-auto w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">回款数据分析看板</h2>
          <p className="text-slate-500 mt-1">实时监控企业合同回款进度、坏账风险及财务表现</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-bold hover:bg-slate-50 shadow-sm transition-all">
            <span className="material-symbols-outlined text-lg">calendar_today</span>
            <span>2024年</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:opacity-90 shadow-lg shadow-primary/20 transition-all">
            <span className="material-symbols-outlined text-lg">download</span>
            <span>导出报表</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: '本月目标回款', value: '¥2,850,000', sub: '+5.2% 较上月', icon: 'target', color: 'text-primary', bg: 'bg-primary/10' },
          { title: '实际回款额', value: '¥2,140,500', sub: '+8.4% 较上月', icon: 'payments', color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
          { title: '回款完成率', value: '75.1%', sub: '季度目标 80%', icon: 'pie_chart', color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { title: '同比增长', value: '+12.5%', sub: '+1.2% 较上年同期', icon: 'trending_up', color: 'text-primary', bg: 'bg-primary/10' },
        ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-sm font-medium">{card.title}</span>
              <div className={`p-2 rounded-lg ${card.bg}`}>
                <span className={`material-symbols-outlined ${card.color}`}>{card.icon}</span>
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900 mb-2">{card.value}</p>
            <div className="flex items-center gap-1">
               <span className="material-symbols-outlined text-emerald-500 text-sm">trending_up</span>
               <span className="text-xs font-bold text-slate-500">{card.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">回款趋势分析</h3>
            <div className="flex gap-2">
                <span className="flex items-center gap-1 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-primary"></div>计划</span>
                <span className="flex items-center gap-1 text-xs text-slate-500"><div className="w-2 h-2 rounded-full bg-slate-300"></div>实际</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={12}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="planned" fill="#145bff" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">回款状态分布</h3>
          <div className="h-[250px] w-full relative">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={dataPie}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {dataPie.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[65%] text-center">
                 <p className="text-3xl font-black text-slate-800">85%</p>
                 <p className="text-xs text-slate-500 font-medium">总体回款率</p>
             </div>
          </div>
        </div>
      </div>

      {/* Overdue Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">逾期未付合同预警</h3>
            <button className="text-primary text-sm font-bold hover:underline">查看全部</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-900 font-semibold border-b border-slate-100">
                    <tr>
                        <th className="px-6 py-4">合同名称</th>
                        <th className="px-6 py-4">客户方</th>
                        <th className="px-6 py-4">待收金额</th>
                        <th className="px-6 py-4">逾期天数</th>
                        <th className="px-6 py-4">负责人</th>
                        <th className="px-6 py-4 text-right">操作</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {overdueData.map((item, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                            <td className="px-6 py-4">{item.client}</td>
                            <td className="px-6 py-4 text-slate-900 font-bold">¥{item.amount.toLocaleString()}</td>
                            <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">{item.days} 天</span></td>
                            <td className="px-6 py-4 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-600 font-bold">{item.owner[0]}</div>
                                {item.owner}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-primary">
                                    <span className="material-symbols-outlined">more_vert</span>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;