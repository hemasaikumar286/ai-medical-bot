import { useTranslation }
from "react-i18next";

export default function LanguageSwitcher(){

 const { i18n } =
 useTranslation();

 return (

  <select
   className="bg-slate-800 text-white px-3 py-2 rounded-xl"
   onChange={(e)=>
    i18n.changeLanguage(
      e.target.value
    )
   }
  >

   <option value="en">
    English
   </option>

   <option value="te">
    తెలుగు
   </option>

   <option value="hi">
    हिन्दी
   </option>

  </select>

 );

}