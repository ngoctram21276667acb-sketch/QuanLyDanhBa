import React from 'react';
import ContactItem from './ContactItem';
import { Contact } from 'lucide-react';

function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Danh sách liên hệ</h2>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            0 người
          </span>
        </div>

        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/50 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <div className="mb-4 rounded-2xl bg-slate-100 p-4 text-slate-400 dark:bg-slate-800">
            <Contact size={48} />
          </div>
          <h3 className="mb-2 text-lg font-medium text-slate-800 dark:text-slate-200">
            Chưa có liên hệ nào
          </h3>
          <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">
            Danh bạ của bạn đang trống. Hãy thêm người mới ở biểu mẫu bên cạnh.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium">Danh sách liên hệ</h2>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300">
          {contacts.length} người
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {contacts.map((contact) => (
          <ContactItem key={contact.id} contact={contact} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export default ContactList;
