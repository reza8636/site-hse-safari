import React, { useState } from 'react';
import { TBM, ShiftType, Employee } from '../types';
import { HardHat, Users, CheckSquare, Plus, ChevronDown, ChevronUp, Settings, Trash2, Edit2, Save, X, ArrowLeft } from 'lucide-react';

interface Props {
  tbms: TBM[];
  setTbms: React.Dispatch<React.SetStateAction<TBM[]>>;
  employees: Employee[];
  availableTopics: string[];
  setAvailableTopics: React.Dispatch<React.SetStateAction<string[]>>;
}

export const TbmManagement: React.FC<Props> = ({ tbms, setTbms, employees, availableTopics, setAvailableTopics }) => {
  const [showForm, setShowForm] = useState(false);
  const [newTbm, setNewTbm] = useState<Partial<TBM>>({
    shift: ShiftType.A,
    topics: [],
    attendees: []
  });
  
  // Topic Management State
  const [isManagingTopics, setIsManagingTopics] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  const [editingTopicIndex, setEditingTopicIndex] = useState<number | null>(null);
  const [editingTopicText, setEditingTopicText] = useState('');

  // For attendee selection
  const [attendeeSearch, setAttendeeSearch] = useState('');

  const handleTopicToggle = (topic: string) => {
    const current = newTbm.topics || [];
    if (current.includes(topic)) {
      setNewTbm({ ...newTbm, topics: current.filter(t => t !== topic) });
    } else {
      setNewTbm({ ...newTbm, topics: [...current, topic] });
    }
  };

  const handleAttendeeToggle = (empId: string) => {
      const current = newTbm.attendees || [];
      if (current.includes(empId)) {
          setNewTbm({...newTbm, attendees: current.filter(id => id !== empId)});
      } else {
          setNewTbm({...newTbm, attendees: [...current, empId]});
      }
  }

  // --- Topic Management Functions ---
  const handleAddTopic = () => {
    if(!newTopicName.trim()) return;
    if(availableTopics.includes(newTopicName.trim())) return alert('این عنوان قبلا ثبت شده است.');
    setAvailableTopics([...availableTopics, newTopicName.trim()]);
    setNewTopicName('');
  };

  const startEditingTopic = (index: number, text: string) => {
    setEditingTopicIndex(index);
    setEditingTopicText(text);
  };

  const saveEditedTopic = (index: number) => {
    if(!editingTopicText.trim()) return;
    const updated = [...availableTopics];
    updated[index] = editingTopicText.trim();
    setAvailableTopics(updated);
    setEditingTopicIndex(null);
  };

  const deleteTopic = (index: number) => {
    if(window.confirm('آیا از حذف این عنوان آموزشی اطمینان دارید؟')) {
        const updated = availableTopics.filter((_, i) => i !== index);
        setAvailableTopics(updated);
        // Also remove from current selection if selected
        const topicToRemove = availableTopics[index];
        if (newTbm.topics?.includes(topicToRemove)) {
             setNewTbm({ ...newTbm, topics: newTbm.topics.filter(t => t !== topicToRemove) });
        }
    }
  };
  // ----------------------------------

  const handleSave = () => {
    if (!newTbm.date || !newTbm.supervisor) return alert('لطفا تاریخ و نام برگزارکننده را وارد کنید');
    
    const tbm: TBM = {
      id: Date.now().toString(),
      date: newTbm.date,
      shift: newTbm.shift || ShiftType.A,
      supervisor: newTbm.supervisor,
      attendees: newTbm.attendees || [],
      topics: newTbm.topics || [],
      notes: newTbm.notes
    };

    setTbms([tbm, ...tbms]);
    setShowForm(false);
    setNewTbm({ shift: ShiftType.A, topics: [], attendees: [] });
  };

  const deleteTbm = (id: string) => {
      if(window.confirm('آیا از حذف این گزارش TBM اطمینان دارید؟')) {
          setTbms(tbms.filter(t => t.id !== id));
      }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <HardHat className="text-blue-600" />
          مدیریت TBM (Toolbox Meeting)
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-md"
        >
          {showForm ? <ChevronUp /> : <Plus />}
          {showForm ? 'بستن فرم' : 'ثبت TBM جدید'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 animate-in slide-in-from-top-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">تاریخ برگزاری</label>
              <input 
                type="text" 
                placeholder="1402/01/01"
                className="w-full border rounded-lg p-2"
                value={newTbm.date || ''}
                onChange={e => setNewTbm({...newTbm, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">شیفت کاری</label>
              <select 
                className="w-full border rounded-lg p-2"
                value={newTbm.shift}
                onChange={e => setNewTbm({...newTbm, shift: e.target.value as ShiftType})}
              >
                {Object.values(ShiftType).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">نام برگزار کننده</label>
              <input 
                className="w-full border rounded-lg p-2"
                placeholder="نام سرپرست..."
                value={newTbm.supervisor || ''}
                onChange={e => setNewTbm({...newTbm, supervisor: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            
            {/* Topics Section */}
            <div className="border rounded-lg p-4 bg-slate-50 flex flex-col h-full">
                <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-black flex items-center gap-2">
                        <CheckSquare size={16} />
                        {isManagingTopics ? 'مدیریت عناوین آموزشی' : 'عناوین آموزشی'}
                    </h4>
                    <button 
                        onClick={() => {
                            setIsManagingTopics(!isManagingTopics);
                            setEditingTopicIndex(null);
                        }}
                        className={`text-xs px-2 py-1 rounded flex items-center gap-1 transition-colors ${isManagingTopics ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}
                    >
                        {isManagingTopics ? (
                            <><ArrowLeft size={14} /> بازگشت</>
                        ) : (
                            <><Settings size={14} /> مدیریت</>
                        )}
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto min-h-[160px] max-h-64 pr-1">
                    {isManagingTopics ? (
                        // Edit Mode
                        <div className="space-y-2">
                            {availableTopics.map((topic, idx) => (
                                <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded border border-slate-200">
                                    {editingTopicIndex === idx ? (
                                        <>
                                            <input 
                                                autoFocus
                                                value={editingTopicText}
                                                onChange={e => setEditingTopicText(e.target.value)}
                                                className="flex-1 text-sm border-b border-blue-500 outline-none px-1"
                                            />
                                            <button onClick={() => saveEditedTopic(idx)} className="text-green-600 hover:bg-green-50 p-1 rounded"><Save size={14}/></button>
                                            <button onClick={() => setEditingTopicIndex(null)} className="text-slate-400 hover:bg-slate-100 p-1 rounded"><X size={14}/></button>
                                        </>
                                    ) : (
                                        <>
                                            <span className="flex-1 text-sm text-black">{topic}</span>
                                            <button onClick={() => startEditingTopic(idx, topic)} className="text-blue-500 hover:bg-blue-50 p-1 rounded"><Edit2 size={14}/></button>
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteTopic(idx);
                                                }} 
                                                className="text-red-500 hover:bg-red-50 p-1 rounded"
                                                title="حذف عنوان"
                                            >
                                                <Trash2 size={14}/>
                                            </button>
                                        </>
                                    )}
                                </div>
                            ))}
                            <div className="flex items-center gap-2 mt-4 pt-2 border-t border-slate-200">
                                <input 
                                    placeholder="عنوان آموزشی جدید..."
                                    value={newTopicName}
                                    onChange={e => setNewTopicName(e.target.value)}
                                    className="flex-1 text-sm border rounded px-2 py-1.5 focus:border-blue-500 outline-none"
                                    onKeyDown={e => e.key === 'Enter' && handleAddTopic()}
                                />
                                <button onClick={handleAddTopic} className="bg-green-600 text-white p-1.5 rounded hover:bg-green-700">
                                    <Plus size={16}/>
                                </button>
                            </div>
                        </div>
                    ) : (
                        // Selection Mode
                        <div className="grid grid-cols-2 gap-2">
                            {availableTopics.length === 0 ? (
                                <p className="col-span-2 text-center text-slate-400 text-sm py-4">عنوان آموزشی تعریف نشده است.</p>
                            ) : (
                                availableTopics.map(topic => (
                                    <label key={topic} className="flex items-center gap-2 text-sm text-black cursor-pointer p-1 hover:bg-slate-100 rounded select-none">
                                        <input 
                                            type="checkbox" 
                                            checked={newTbm.topics?.includes(topic)}
                                            onChange={() => handleTopicToggle(topic)}
                                            className="rounded text-blue-600 focus:ring-blue-500"
                                        />
                                        {topic}
                                    </label>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Attendees Section */}
            <div className="border rounded-lg p-4 bg-slate-50 flex flex-col h-full">
                <h4 className="font-bold text-black mb-3 flex items-center gap-2">
                    <Users size={16} />
                    حاضرین در جلسه
                </h4>
                <input 
                  placeholder="جستجو نام پرسنل..." 
                  className="w-full border rounded p-1.5 text-sm mb-2"
                  value={attendeeSearch}
                  onChange={e => setAttendeeSearch(e.target.value)}
                />
                <div className="overflow-y-auto max-h-64 space-y-1">
                    {employees.filter(e => e.name.includes(attendeeSearch)).map(emp => (
                        <label key={emp.id} className="flex items-center gap-2 text-sm text-black cursor-pointer p-1 hover:bg-slate-100 rounded select-none">
                             <input 
                                type="checkbox" 
                                checked={newTbm.attendees?.includes(emp.id)}
                                onChange={() => handleAttendeeToggle(emp.id)}
                                className="rounded text-blue-600"
                            />
                            {emp.name} ({emp.personnelCode})
                        </label>
                    ))}
                </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">انصراف</button>
              <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">ثبت TBM</button>
          </div>
        </div>
      )}

      {/* TBM List */}
      <div className="grid gap-4">
          {tbms.length === 0 ? (
              <div className="text-center p-10 bg-white rounded-xl border border-dashed text-slate-400">
                  هنوز هیچ جلسه TBM ثبت نشده است.
              </div>
          ) : (
              tbms.map(tbm => (
                  <div key={tbm.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start border-b pb-3 mb-3">
                          <div className="flex gap-4 items-center">
                              <span className="font-bold text-lg text-slate-800">{tbm.date}</span>
                              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-sm font-medium">شیفت {tbm.shift}</span>
                              <span className="text-sm text-slate-500">برگزارکننده: {tbm.supervisor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                             <span className="text-sm text-slate-400">شناسه: {tbm.id.slice(-6)}</span>
                             <button onClick={() => deleteTbm(tbm.id)} className="text-slate-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors" title="حذف گزارش">
                                <Trash2 size={16} />
                             </button>
                          </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                              <p className="text-xs font-bold text-slate-500 uppercase mb-2">عناوین آموزشی:</p>
                              <div className="flex flex-wrap gap-2">
                                  {tbm.topics.map((t, i) => (
                                      <span key={i} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">{t}</span>
                                  ))}
                              </div>
                          </div>
                          <div>
                             <p className="text-xs font-bold text-slate-500 uppercase mb-2">حاضرین ({tbm.attendees.length} نفر):</p>
                             <div className="text-sm text-slate-600 truncate">
                                 {tbm.attendees.map(id => employees.find(e => e.id === id)?.name).join('، ')}
                             </div>
                          </div>
                      </div>
                  </div>
              ))
          )}
      </div>
    </div>
  );
};