import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  XCircle, 
  Trash2, 
  Check, 
  Filter,
  Inbox
} from 'lucide-react';
import { db } from '../services/mockDatabase';
import { SystemNotification, NotificationType } from '../types';

const NotificationsView: React.FC = () => {
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD' | 'SYSTEM' | 'CLINICAL'>('ALL');

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setNotifications(db.getNotifications());
  };

  const handleMarkAsRead = (id: string) => {
    db.markNotificationAsRead(id);
    refreshData();
  };

  const handleMarkAllAsRead = () => {
    db.markAllNotificationsAsRead();
    refreshData();
  };

  const handleDelete = (id: string) => {
    db.deleteNotification(id);
    refreshData();
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'UNREAD') return !n.isRead;
    if (filter === 'SYSTEM') return n.category === 'SYSTEM';
    if (filter === 'CLINICAL') return n.category === 'CLINICAL';
    return true;
  });

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'SUCCESS': return <CheckCircle size={20} className="text-emerald-500" />;
      case 'WARNING': return <AlertTriangle size={20} className="text-amber-500" />;
      case 'ERROR': return <XCircle size={20} className="text-red-500" />;
      case 'INFO': return <Info size={20} className="text-blue-500" />;
    }
  };

  const getBgColor = (type: NotificationType) => {
    switch (type) {
        case 'SUCCESS': return 'bg-emerald-50';
        case 'WARNING': return 'bg-amber-50';
        case 'ERROR': return 'bg-red-50';
        case 'INFO': return 'bg-blue-50';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
             <Bell className="text-primary-600" /> Notifications & Alerts
           </h1>
           <p className="text-sm text-slate-500 mt-1">Stay updated with system events, clinical alerts, and reminders.</p>
        </div>
        
        <div className="flex gap-2">
           {notifications.some(n => !n.isRead) && (
             <button 
               onClick={handleMarkAllAsRead}
               className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium shadow-sm"
             >
               <Check size={16} /> Mark all as read
             </button>
           )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
         {/* Filters Sidebar */}
         <div className="w-full md:w-64 space-y-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2">
                <button 
                  onClick={() => setFilter('ALL')}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm font-medium transition-colors ${filter === 'ALL' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Inbox size={18} /> All Notifications
                  </div>
                  <span className="bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full text-xs">
                    {notifications.length}
                  </span>
                </button>
                <button 
                  onClick={() => setFilter('UNREAD')}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm font-medium transition-colors ${filter === 'UNREAD' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <Bell size={18} /> Unread
                  </div>
                  {notifications.filter(n => !n.isRead).length > 0 && (
                     <span className="bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-xs font-bold">
                        {notifications.filter(n => !n.isRead).length}
                     </span>
                  )}
                </button>
                <div className="my-2 border-t border-slate-100 mx-2"></div>
                <button 
                  onClick={() => setFilter('SYSTEM')}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm font-medium transition-colors ${filter === 'SYSTEM' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={18} /> System Alerts
                  </div>
                </button>
                <button 
                  onClick={() => setFilter('CLINICAL')}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between text-sm font-medium transition-colors ${filter === 'CLINICAL' ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <div className="flex items-center gap-3">
                    <ActivityIcon /> Clinical Updates
                  </div>
                </button>
            </div>
         </div>

         {/* Notification List */}
         <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[500px]">
            {filteredNotifications.length > 0 ? (
               <div className="divide-y divide-slate-100">
                  {filteredNotifications.map(item => (
                    <div 
                      key={item.id} 
                      className={`p-5 flex gap-4 transition-colors hover:bg-slate-50 group relative ${!item.isRead ? 'bg-blue-50/30' : ''}`}
                    >
                       <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getBgColor(item.type)}`}>
                          {getIcon(item.type)}
                       </div>
                       <div className="flex-1 pr-8">
                          <div className="flex justify-between items-start mb-1">
                             <h3 className={`text-sm font-semibold ${!item.isRead ? 'text-slate-900' : 'text-slate-700'}`}>
                                {item.title}
                             </h3>
                             <span className="text-xs text-slate-400 whitespace-nowrap">{item.timestamp}</span>
                          </div>
                          <p className={`text-sm ${!item.isRead ? 'text-slate-800' : 'text-slate-500'}`}>
                             {item.message}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                             <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded">
                                {item.category}
                             </span>
                             {!item.isRead && (
                                <button 
                                  onClick={() => handleMarkAsRead(item.id)} 
                                  className="text-xs text-primary-600 hover:text-primary-700 font-medium hover:underline"
                                >
                                  Mark as read
                                </button>
                             )}
                          </div>
                       </div>
                       
                       <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                             onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                             className="p-1.5 text-slate-400 hover:text-red-500 rounded hover:bg-red-50 transition-colors"
                             title="Delete notification"
                          >
                             <Trash2 size={16} />
                          </button>
                       </div>
                       {!item.isRead && (
                          <div className="absolute top-5 left-2 w-2 h-2 rounded-full bg-primary-500"></div>
                       )}
                    </div>
                  ))}
               </div>
            ) : (
               <div className="h-full flex flex-col items-center justify-center text-center p-12 text-slate-400">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                     <Bell size={24} className="opacity-20 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-700">All caught up!</h3>
                  <p className="max-w-xs mx-auto mt-2 text-sm">You have no {filter !== 'ALL' ? filter.toLowerCase() : ''} notifications at the moment.</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
};

const ActivityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
)

export default NotificationsView;