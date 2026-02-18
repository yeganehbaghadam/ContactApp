import React from 'react';
import styles from "./SearchBar.module.css";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className={styles.Searchbar}>
            <p> جستجوی مخاطب :</p>
            <input type="text"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
    );
};

export default SearchBar;