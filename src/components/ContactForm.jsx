import React, { useEffect, useState } from 'react';
import styles from "./ContactForm.module.css";
import inputs from '../constance/input';

const ContactForm = ({setShowmodal , addContactHandler ,selectedContact ,setSelectedContact , updateContactHandler}) => {
    const [form , setForm] = useState(
        selectedContact || {
            nameandfamily : "",
            email : "",
            job : "",
            phonenumber : "",
        }
    );
    const [error , setError] = useState({});

   useEffect(() => {
    if (selectedContact) {
        setForm(selectedContact);
    } else {
        setForm({
        nameandfamily: "",
        email: "",
        job: "",
        phonenumber: "",
        });
    }
    }, [selectedContact]);


    const validate = () => {
        const newErrors = {};

        if (!form.nameandfamily.trim()) {
            newErrors.nameandfamily = "نام و نام خانوادگی الزامی است";
        }
        if (!form.email.trim()) {
            newErrors.email = "ایمیل الزامی است";
        }
        if (!form.job.trim()) {
            newErrors.job = "شغل الزامی است";
        }
        if (!form.phonenumber.trim()) {
            newErrors.phonenumber = "شماره تلفن الزامی است";
        }
        if (form.nameandfamily.trim().length < 7 ) {
            newErrors.nameandfamily = "نام و نام خانوادگی حداقل باید ۷ کاراکتر باشد";
        }
        if (form.phonenumber.trim().length !== 11) {
            newErrors.phonenumber = "شماره تلفن باید دقیقاً ۱۱ رقم باشد";
        }


        setError(newErrors);

        return Object.keys(newErrors).length === 0;
        }


    const changeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setForm({...form , [name] : value});
    }

    return (
        <div className={styles.form}>
            <h2>
              {selectedContact ? "ویرایش مخاطب" : "افزودن مخاطب"}
            </h2>

            {inputs.map((input , index) => (
               <div key={index}>
                 <input
                        type={input.type}
                        placeholder={input.placeholder}
                        name={input.name}
                        value={form[input.name]}
                        onChange={changeHandler}
                    />
                    {error[input.name] && (
                        <p className={styles.error}>{error[input.name]}</p>
                    )}
               </div>
            ))}
            

           <div className={styles.addBtn}>
              {selectedContact ? (
                <>
                    <button onClick={() => {
                        if (!validate()) return;
                        updateContactHandler(form);
                        setSelectedContact(null);
                        setShowmodal(false);
                    }}>

                        تایید ویرایش
                    </button>
                    <button className={styles.cancleEdit} onClick={() => {
                        setSelectedContact(null);
                        setShowmodal(false);
                        }}>
                        انصراف
                    </button>
                </>
                ) : (
                <button onClick={() => {
                    if (!validate()) return;
                    addContactHandler(form);
                    setShowmodal(false);
                }}>

                    افزودن مخاطب
                </button>
            )}
           </div>

      </div>
    );
};

export default ContactForm;