import React, { useState } from 'react';
import styles from "./Contacts.module.css";
import addContact from "../images/addContact.svg";
import edit from "../images/edit.svg";
import Modal from './Modal';

const Contacts = ({contacts , onEdit , onToggleSelect , selectedIds}) => {
    return (
        <div className={styles.contactList}>
            {contacts.length === 0 ?
            
            (
               <div className={styles.emptybox}>
                    <img src={addContact} alt="" />
                   <p>
                      مخاطبی وجود ندارد لطفا مخاطب اضافه کنید
                  </p>
              </div>
            )
            : 
            (
                contacts.map((contact) => (
                  <div className={styles.contactitem} key={contact.id}>
                        <p className={styles.namefamily}>{contact.nameandfamily}</p>
                        <p className={styles.email}>{contact.email}</p>
                        <button onClick={() => onEdit(contact)} className={styles.editbtn}>
                            <img src={edit} alt="" />
                        </button>
                        <div>
                            <input type="checkbox" className={styles.checkbox}
                             checked={selectedIds.includes(contact.id)}
                             onChange={() => onToggleSelect(contact.id)}
                            />
                        </div>
                  </div>
                ))
            )
            }
        </div>
    );
};

export default Contacts;