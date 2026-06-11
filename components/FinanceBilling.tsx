import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  DollarSign, 
  FileText, 
  Plus, 
  Search, 
  TrendingUp, 
  TrendingDown,
  CheckCircle, 
  Clock, 
  X,
  Filter,
  Download,
  Printer,
  Trash2,
  PieChart,
  Calendar,
  MoreVertical,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart as RePieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { db } from '../services/mockDatabase';
import { Bill, Patient, Expense, InvoiceItem } from '../types';

type FinanceTab = 'DASHBOARD' | 'INVOICES' | 'EXPENSES';

interface FinanceBillingProps {
  permissions: { [key: string]: boolean };
}

const FinanceBilling: React.FC<FinanceBillingProps> = ({ permissions }) => {
  const [activeTab, setActiveTab] = useState<FinanceTab>('DASHBOARD');
  const [bills, setBills] = useState<Bill[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);

  const refreshData = () => {
    setBills(db.getBills());
    setExpenses(db.getExpenses());
    setPatients(db.getPatients());
  };

  useEffect(() => {
    refreshData();
    // Set default active tab based on permissions
    if (permissions.view_dashboard) setActiveTab('DASHBOARD');
    else if (permissions.view_invoices) setActiveTab('INVOICES');
    else if (permissions.view_expenses) setActiveTab('EXPENSES');
  }, [permissions]);

  const getPatientName = (id: string) => patients.find(p => p.id === id)?.name || 'Unknown';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header with Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800">Financial System</h1>
           <p className="text-sm text-slate-500">Manage revenue, invoices, and clinic expenses.</p>
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
           {permissions.view_dashboard && (
             <button 
               onClick={() => setActiveTab('DASHBOARD')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'DASHBOARD' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Overview
             </button>
           )}
           {permissions.view_invoices && (
             <button 
               onClick={() => setActiveTab('INVOICES')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'INVOICES' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Invoices
             </button>
           )}
           {permissions.view_expenses && (
             <button 
               onClick={() => setActiveTab('EXPENSES')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${activeTab === 'EXPENSES' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               Expenses
             </button>
           )}
        </div>
      </div>

      <div className="min-h-[600px]">
         {activeTab === 'DASHBOARD' && permissions.view_dashboard && <FinancialDashboard bills={bills} expenses={expenses} />}
         {activeTab === 'INVOICES' && permissions.view_invoices && <InvoiceManager bills={bills} patients={patients} refreshData={refreshData} getPatientName={getPatientName} canCreate={permissions.create_invoice} />}
         {activeTab === 'EXPENSES' && permissions.view_expenses && <ExpenseManager expenses={expenses} refreshData={refreshData} canCreate={permissions.create_expense} />}
      </div>
    </div>
  );
};

// --- SUB-COMPONENT: DASHBOARD ---
const FinancialDashboard: React.FC<{ bills: Bill[], expenses: Expense[] }> = ({ bills, expenses }) => {
  // Stats Calculation
  const totalRevenue = bills.filter(b => b.status === 'Paid').reduce((acc, curr) => acc + curr.amount, 0);
  const pendingRevenue = bills.filter(b => b.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  // Chart Data Preparation (Mocking trend data based on current data)
  const chartData = [
    { name: 'Week 1', income: totalRevenue * 0.2, expense: totalExpenses * 0.25 },
    { name: 'Week 2', income: totalRevenue * 0.3, expense: totalExpenses * 0.2 },
    { name: 'Week 3', income: totalRevenue * 0.1, expense: totalExpenses * 0.4 },
    { name: 'Week 4', income: totalRevenue * 0.4, expense: totalExpenses * 0.15 },
  ];

  // Expense Categories for Pie Chart
  const expenseCategories = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.keys(expenseCategories).map(key => ({
    name: key,
    value: expenseCategories[key]
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="space-y-6">
       {/* Stats Cards */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-sm font-medium text-slate-500">Total Income</p>
                   <h3 className="text-2xl font-bold text-slate-800 mt-1">${totalRevenue.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><TrendingUp size={20} /></div>
             </div>
             <p className="text-xs text-slate-400 mt-4">+12% from last month</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-sm font-medium text-slate-500">Total Expenses</p>
                   <h3 className="text-2xl font-bold text-slate-800 mt-1">${totalExpenses.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-red-100 rounded-lg text-red-600"><TrendingDown size={20} /></div>
             </div>
             <p className="text-xs text-slate-400 mt-4">+5% operational costs</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-sm font-medium text-slate-500">Net Profit</p>
                   <h3 className={`text-2xl font-bold mt-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      ${netProfit.toLocaleString()}
                   </h3>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><DollarSign size={20} /></div>
             </div>
             <p className="text-xs text-slate-400 mt-4">Calculated (Income - Expense)</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-sm font-medium text-slate-500">Pending</p>
                   <h3 className="text-2xl font-bold text-slate-800 mt-1">${pendingRevenue.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-amber-100 rounded-lg text-amber-600"><Clock size={20} /></div>
             </div>
             <p className="text-xs text-slate-400 mt-4">Unpaid Invoices</p>
          </div>
       </div>

       {/* Charts */}
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="text-lg font-bold text-slate-800 mb-6">Financial Performance</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={chartData}>
                      <defs>
                         <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                         </linearGradient>
                         <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="income" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorIncome)" />
                      <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="text-lg font-bold text-slate-800 mb-6">Expense Breakdown</h3>
             <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                   <RePieChart>
                      <Pie
                        data={pieData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                   </RePieChart>
                </ResponsiveContainer>
             </div>
          </div>
       </div>
    </div>
  );
}

// --- SUB-COMPONENT: INVOICE MANAGER ---
interface InvoiceManagerProps {
  bills: Bill[];
  patients: Patient[];
  refreshData: () => void;
  getPatientName: (id: string) => string;
  canCreate: boolean;
}

const InvoiceManager: React.FC<InvoiceManagerProps> = ({ bills, patients, refreshData, getPatientName, canCreate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewInvoice, setViewInvoice] = useState<Bill | null>(null);

  // Invoice Filter Logic
  const filteredBills = bills.filter(bill => 
    bill.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    getPatientName(bill.patientId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusToggle = (bill: Bill) => {
    const newStatus = bill.status === 'Paid' ? 'Pending' : 'Paid';
    db.updateBillStatus(bill.id, newStatus);
    refreshData();
  };

  return (
    <div className="space-y-6">
       <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-80">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
                type="text" 
                placeholder="Search invoice # or patient..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
             />
          </div>
          {canCreate && (
            <button 
               onClick={() => setShowCreateModal(true)}
               className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm flex items-center gap-2"
            >
               <Plus size={18} /> Create Invoice
            </button>
          )}
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Invoice #</th>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Patient</th>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                   <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-slate-100">
                {filteredBills.map(bill => (
                   <tr key={bill.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-primary-600">{bill.id}</td>
                      <td className="px-6 py-4 text-sm text-slate-700">{getPatientName(bill.patientId)}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{bill.date}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-800">${bill.amount.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                           bill.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                           {bill.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2">
                         <button 
                           onClick={() => setViewInvoice(bill)}
                           className="p-1.5 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded"
                           title="View Invoice"
                         >
                            <FileText size={18} />
                         </button>
                         <button 
                           onClick={() => handleStatusToggle(bill)}
                           className={`p-1.5 rounded transition-colors ${bill.status === 'Paid' ? 'text-emerald-500 hover:bg-emerald-50' : 'text-slate-400 hover:text-emerald-500 hover:bg-slate-100'}`}
                           title="Toggle Payment Status"
                         >
                            <CheckCircle size={18} />
                         </button>
                      </td>
                   </tr>
                ))}
                {filteredBills.length === 0 && (
                   <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400">No invoices found.</td>
                   </tr>
                )}
             </tbody>
          </table>
       </div>

       {showCreateModal && <CreateInvoiceModal onClose={() => setShowCreateModal(false)} patients={patients} onSuccess={refreshData} />}
       {viewInvoice && <ViewInvoiceModal invoice={viewInvoice} onClose={() => setViewInvoice(null)} getPatientName={getPatientName} />}
    </div>
  );
}

// --- SUB-COMPONENT: EXPENSE MANAGER ---
const ExpenseManager: React.FC<{ expenses: Expense[], refreshData: () => void, canCreate: boolean }> = ({ expenses, refreshData, canCreate }) => {
   const [showModal, setShowModal] = useState(false);
   
   const handleDelete = (id: string) => {
      if(window.confirm('Are you sure you want to delete this expense?')) {
         db.deleteExpense(id);
         refreshData();
      }
   }

   return (
      <div className="space-y-6">
         <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Operational Expenses</h3>
            {canCreate && (
               <button 
                 onClick={() => setShowModal(true)}
                 className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors shadow-sm flex items-center gap-2"
               >
                  <Plus size={18} /> Add Expense
               </button>
            )}
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expenses.map(expense => (
               <div key={expense.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-red-200 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                     <div className="p-2 rounded-lg bg-red-50 text-red-500">
                        <Activity size={20} />
                     </div>
                     <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${
                        expense.status === 'Paid' ? 'bg-slate-100 text-slate-600' : 'bg-amber-100 text-amber-700'
                     }`}>
                        {expense.status}
                     </span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg mb-1">{expense.title}</h4>
                  <p className="text-sm text-slate-500 mb-4">{expense.category} &bull; {expense.date}</p>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                     <span className="text-lg font-bold text-slate-900">${expense.amount.toFixed(2)}</span>
                     <button 
                        onClick={() => handleDelete(expense.id)}
                        className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                     >
                        <Trash2 size={18} />
                     </button>
                  </div>
               </div>
            ))}
         </div>
         
         {showModal && <CreateExpenseModal onClose={() => setShowModal(false)} onSuccess={refreshData} />}
      </div>
   )
}

// --- MODALS ---

const CreateInvoiceModal: React.FC<{ onClose: () => void, patients: Patient[], onSuccess: () => void }> = ({ onClose, patients, onSuccess }) => {
   const [patientId, setPatientId] = useState('');
   const [items, setItems] = useState<InvoiceItem[]>([{ id: '1', description: '', quantity: 1, unitPrice: 0, total: 0 }]);
   const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
   const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'Insurance'>('Cash');

   const addItem = () => {
      setItems([...items, { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0, total: 0 }]);
   };

   const removeItem = (id: string) => {
      if (items.length > 1) {
         setItems(items.filter(i => i.id !== id));
      }
   };

   const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
      const newItems = items.map(item => {
         if (item.id === id) {
            const updated = { ...item, [field]: value };
            if (field === 'quantity' || field === 'unitPrice') {
               updated.total = Number(updated.quantity) * Number(updated.unitPrice);
            }
            return updated;
         }
         return item;
      });
      setItems(newItems);
   };

   const calculateTotal = () => items.reduce((sum, item) => sum + item.total, 0);

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!patientId) return;

      const totalAmount = calculateTotal();
      
      db.addBill({
         patientId,
         amount: totalAmount,
         status: 'Pending',
         description: items.map(i => i.description).join(', '),
         date: new Date().toISOString().split('T')[0],
         dueDate,
         paymentMethod,
         items,
         subTotal: totalAmount,
         taxRate: 0,
         taxAmount: 0
      });
      onSuccess();
      onClose();
   };

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
         <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full p-6 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-slate-800">New Invoice</h2>
               <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Patient</label>
                     <select 
                        required 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                        value={patientId}
                        onChange={e => setPatientId(e.target.value)}
                     >
                        <option value="">Select Patient</option>
                        {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                     </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
                        <input 
                           type="date" 
                           className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                           value={dueDate}
                           onChange={e => setDueDate(e.target.value)}
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Payment</label>
                        <select 
                           className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                           value={paymentMethod}
                           onChange={e => setPaymentMethod(e.target.value as any)}
                        >
                           <option value="Cash">Cash</option>
                           <option value="Card">Card</option>
                           <option value="Insurance">Insurance</option>
                        </select>
                     </div>
                  </div>
               </div>

               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Invoice Items</label>
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                     <div className="grid grid-cols-12 gap-3 text-xs font-semibold text-slate-500 uppercase">
                        <div className="col-span-6">Description</div>
                        <div className="col-span-2">Qty</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-1">Total</div>
                        <div className="col-span-1"></div>
                     </div>
                     {items.map((item, index) => (
                        <div key={item.id} className="grid grid-cols-12 gap-3 items-center">
                           <div className="col-span-6">
                              <input 
                                 type="text" 
                                 placeholder="Item description" 
                                 className="w-full px-2 py-1.5 border border-slate-300 rounded outline-none focus:border-primary-500"
                                 value={item.description}
                                 onChange={e => updateItem(item.id, 'description', e.target.value)}
                                 required
                              />
                           </div>
                           <div className="col-span-2">
                              <input 
                                 type="number" 
                                 min="1"
                                 className="w-full px-2 py-1.5 border border-slate-300 rounded outline-none focus:border-primary-500"
                                 value={item.quantity}
                                 onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))}
                                 required
                              />
                           </div>
                           <div className="col-span-2">
                              <input 
                                 type="number" 
                                 min="0"
                                 step="0.01"
                                 className="w-full px-2 py-1.5 border border-slate-300 rounded outline-none focus:border-primary-500"
                                 value={item.unitPrice}
                                 onChange={e => updateItem(item.id, 'unitPrice', Number(e.target.value))}
                                 required
                              />
                           </div>
                           <div className="col-span-1 text-sm font-bold text-slate-700">
                              ${item.total.toFixed(2)}
                           </div>
                           <div className="col-span-1 text-right">
                              <button type="button" onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500">
                                 <Trash2 size={16} />
                              </button>
                           </div>
                        </div>
                     ))}
                     <button type="button" onClick={addItem} className="text-sm text-primary-600 hover:underline font-medium flex items-center gap-1 mt-2">
                        <Plus size={16} /> Add Item
                     </button>
                  </div>
               </div>

               <div className="flex justify-end items-center gap-4 pt-4 border-t border-slate-100">
                  <div className="text-right">
                     <p className="text-sm text-slate-500">Total Amount</p>
                     <p className="text-2xl font-bold text-slate-800">${calculateTotal().toFixed(2)}</p>
                  </div>
                  <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                     Create Invoice
                  </button>
               </div>
            </form>
         </div>
      </div>
   )
}

const ViewInvoiceModal: React.FC<{ invoice: Bill, onClose: () => void, getPatientName: (id: string) => string }> = ({ invoice, onClose, getPatientName }) => {
   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
         <div className="bg-slate-200 rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            <div className="flex justify-between items-center p-4 bg-slate-800 text-white rounded-t-xl">
               <h2 className="font-bold">Preview Invoice</h2>
               <button onClick={onClose} className="hover:text-slate-300"><X size={20} /></button>
            </div>
            
            {/* Invoice Paper Layout */}
            <div className="bg-white p-8 sm:p-12 shadow-sm text-slate-800 flex-1">
               <div className="flex justify-between items-start mb-12">
                  <div>
                     <h1 className="text-4xl font-bold text-primary-600 tracking-tight">INVOICE</h1>
                     <p className="text-slate-500 mt-1"># {invoice.id}</p>
                  </div>
                  <div className="text-right">
                     <h3 className="font-bold text-lg">Shifa HMS Clinic</h3>
                     <p className="text-sm text-slate-500">123 Health Street</p>
                     <p className="text-sm text-slate-500">Mogadishu, Somalia</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Bill To</p>
                     <h3 className="font-bold text-lg">{getPatientName(invoice.patientId)}</h3>
                     <p className="text-sm text-slate-500">Patient ID: {invoice.patientId}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
                        <p className="font-medium">{invoice.date}</p>
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Due Date</p>
                        <p className="font-medium">{invoice.dueDate || invoice.date}</p>
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${invoice.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                           {invoice.status.toUpperCase()}
                        </span>
                     </div>
                  </div>
               </div>

               <div className="mb-8">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b-2 border-slate-100">
                           <th className="py-3 text-sm font-bold text-slate-600 uppercase">Description</th>
                           <th className="py-3 text-sm font-bold text-slate-600 uppercase text-right">Qty</th>
                           <th className="py-3 text-sm font-bold text-slate-600 uppercase text-right">Price</th>
                           <th className="py-3 text-sm font-bold text-slate-600 uppercase text-right">Total</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                        {invoice.items && invoice.items.length > 0 ? (
                           invoice.items.map((item, i) => (
                              <tr key={i}>
                                 <td className="py-4 text-sm font-medium">{item.description}</td>
                                 <td className="py-4 text-sm text-right text-slate-600">{item.quantity}</td>
                                 <td className="py-4 text-sm text-right text-slate-600">${item.unitPrice.toFixed(2)}</td>
                                 <td className="py-4 text-sm text-right font-bold text-slate-800">${item.total.toFixed(2)}</td>
                              </tr>
                           ))
                        ) : (
                           <tr>
                              <td className="py-4 text-sm font-medium">{invoice.description}</td>
                              <td className="py-4 text-sm text-right text-slate-600">1</td>
                              <td className="py-4 text-sm text-right text-slate-600">${invoice.amount.toFixed(2)}</td>
                              <td className="py-4 text-sm text-right font-bold text-slate-800">${invoice.amount.toFixed(2)}</td>
                           </tr>
                        )}
                     </tbody>
                  </table>
               </div>

               <div className="flex justify-end border-t-2 border-slate-100 pt-4">
                  <div className="w-48 space-y-2">
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Subtotal</span>
                        <span className="font-medium">${invoice.amount.toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Tax (0%)</span>
                        <span className="font-medium">$0.00</span>
                     </div>
                     <div className="flex justify-between text-lg font-bold border-t border-slate-100 pt-2 mt-2">
                        <span>Total</span>
                        <span className="text-primary-600">${invoice.amount.toFixed(2)}</span>
                     </div>
                  </div>
               </div>
               
               <div className="mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
                  <p>Thank you for choosing Shifa Hospital. Get well soon!</p>
               </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-200 rounded-b-xl flex justify-between items-center">
               <button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Close Preview</button>
               <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700">
                     <Download size={18} /> Download PDF
                  </button>
                  <button 
                     onClick={() => window.print()}
                     className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm"
                  >
                     <Printer size={18} /> Print Invoice
                  </button>
               </div>
            </div>
         </div>
      </div>
   )
}

const CreateExpenseModal: React.FC<{ onClose: () => void, onSuccess: () => void }> = ({ onClose, onSuccess }) => {
   const [formData, setFormData] = useState({
     title: '',
     category: 'Utilities',
     amount: '',
     date: new Date().toISOString().split('T')[0],
     status: 'Paid',
     description: ''
   });

   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     db.addExpense({
       title: formData.title,
       category: formData.category as any,
       amount: Number(formData.amount),
       date: formData.date,
       status: formData.status as any,
       description: formData.description
     });
     onSuccess();
     onClose();
   };

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
         <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-slate-100">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold text-slate-800">Add Expense</h2>
               <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Expense Title</label>
                  <input 
                     required 
                     type="text" 
                     className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                     value={formData.title}
                     onChange={e => setFormData({...formData, title: e.target.value})}
                     placeholder="e.g. Office Rent"
                  />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                     <select 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                     >
                        <option value="Utilities">Utilities</option>
                        <option value="Inventory">Inventory</option>
                        <option value="Salary">Salary</option>
                        <option value="Equipment">Equipment</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Other">Other</option>
                     </select>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Amount ($)</label>
                     <input 
                        required 
                        type="number" 
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                        value={formData.amount}
                        onChange={e => setFormData({...formData, amount: e.target.value})}
                     />
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                     <input 
                        required 
                        type="date" 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                     <select 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value})}
                     >
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                     </select>
                  </div>
               </div>

               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description (Optional)</label>
                  <textarea 
                     className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                     rows={3}
                     value={formData.description}
                     onChange={e => setFormData({...formData, description: e.target.value})}
                  />
               </div>

               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-2">
                  <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">Cancel</button>
                  <button type="submit" className="px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-sm transition-colors">Save Expense</button>
               </div>
            </form>
         </div>
      </div>
   );
};

export default FinanceBilling;