import { useState } from 'react';
import Header from './component/Header';
import ContactForm from './component/ContactForm';
import ContactList from './component/ContactList';

function App() {
  const [contacts, setContacts] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleAddContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-5xl p-6">
          <Header
            isDarkMode={isDarkMode}
            toggleTheme={() => setIsDarkMode(!isDarkMode)}
          />

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <ContactForm onAdd={handleAddContact} />
            </div>
            <div className="md:col-span-2">
              <ContactList contacts={contacts} onDelete={handleDeleteContact} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
