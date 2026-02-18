import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import styles from "./App.module.css";
import SearchBar from "./components/SearchBar";
import Contacts from "./components/Contacts";

import addContact from "./images/addContact.svg";
import trash from "./images/trash.svg"
import Modal from "./components/Modal";
import ContactForm from "./components/ContactForm";
import { v4 } from "uuid";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showmodal , setShowmodal] = useState(false);
  const [selectedContact , setSelectedContact] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]); 
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const filteredContacts = contacts.filter(contact =>
    contact.nameandfamily.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addContactHandler = (formData) => {
    const newcontact = {id : v4(), ...formData};
    setContacts(contacts =>[...contacts , newcontact]);
    console.log(contacts)
    toast.success("مخاطب اضافه شد")
  }

  const editContactHandler = (contact) => {
    setSelectedContact(contact);
    setShowmodal(true);
  } 

  const updateContactHandler = (updatedContact) => {
    setContacts(prev =>
      prev.map(contact =>
        contact.id === updatedContact.id ? updatedContact : contact
      )
    );
    setSelectedContact(null);
    toast.success("اطلاعات مخاطب ویرایش شد");
  };

  const toggleSelectHandler = (id) => {
    setSelectedIds(prev =>
      prev.includes(id)
      ? prev.filter(item => item !== id)
      : [...prev , id]
    )
  }

  const deleteSelectedHandler = () => {
    setContacts(prev =>
      prev.filter(contact => !selectedIds.includes(contact.id))
    );
    const count = selectedIds.length;
    setSelectedIds([]);
    toast.error(
      count === 1 ? "یک مخاطب حذف شد" : `${count} مخاطب حذف شدند`
    );
  };


  return (
    <div>
      <div className={styles.header}>
        <div>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        {selectedIds.length > 0 && (
          <button onClick={deleteSelectedHandler} className={styles.deletebtn}>
            <img src={trash} alt="" />
            <p>{selectedIds.length}</p>
          </button>
        )}

        <div>
          <button className={styles.addContactBtn} onClick={() => {setShowmodal(true) , setSelectedContact(null)}}>
              <img src={addContact} />
          </button>
        </div>
      </div>
      <div>
        <Contacts contacts={filteredContacts} onEdit={editContactHandler} selectedIds={selectedIds} onToggleSelect={toggleSelectHandler} />
      </div>
      {
        showmodal && (
          <Modal >
            <ContactForm 
              setShowmodal={setShowmodal} 
              addContactHandler={addContactHandler}
              selectedContact={selectedContact}
              setSelectedContact={setSelectedContact}
              updateContactHandler={updateContactHandler}
            />
          </Modal>
        )}
        <ToastContainer />
    </div>
  )
}

export default App
