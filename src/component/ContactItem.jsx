import React from 'react';
import { Trash2, User } from 'lucide-react';

function ContactItem({ contact, onDelete }) {
  return (
    <div className="group flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          <User size={24} />
        </div>
        <div>
          <h3 className="font-medium text-slate-900 dark:text-white">
            {contact.name}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {contact.phone}
          </p>
        </div>
      </div>

      <button
        onClick={() => onDelete(contact.id)}
        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30 dark:hover:text-red-400"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}

export default ContactItem;
