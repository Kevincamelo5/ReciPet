import React from "react";
import icon from '../../assets/icon.svg';

const items = [
    {
        id: 'home',
        label: 'Reciper',
        path: '/',
        icon: <img src={icon} alt="icono de app" width="24" height="24" />
    }
]

const pages = [
    {
        /**
         * pages section, a zone in the hired part of the principal pages in this zone will be added the options:
         *  home.
         *  generate a new recipe.
         *  about us.
         *  your profile.
         */
    }
]

const filtros = [
    {
        /**
         * adding a filters seccion in the navbar addeng down the pages section.
         */
    }
]

function Navbar() {

    return (
        <>
            {/** navbar component focused to look the principal pages and filters from the app in the over are the pages, the icon
         * off the app, and a search bar. Under the pages are the filters to search recipes in groups based in a relation of 
         * elemnts.
         */}
        </>
    )

}

export default Navbar