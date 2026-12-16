KÁRPÁTALJA ATLASZA – ADATLAP-SZERKESZTŐ V3

ÚJ MŰKÖDÉS
- A térképi objektum adatlapján minden attribútum alatt megjelenik a „＋ Új lap hozzáadása” művelet.
- A műveletre kattintva az új lap automatikusan az adott objektumhoz és a kiválasztott attribútumhoz kapcsolódik.
- Mentés után az attribútum alatt megjelenik az új lap megnyitására szolgáló hivatkozás.
- A szerkesztőben táblázat sorai és oszlopai bővíthetők.
- Külön szöveg-, szám- és képtartalom-blokkok adhatók hozzá.
- Több kép is feltölthető.

KÉPEK TÁROLÁSA
- Alapértelmezésben a képfájlok a böngésző IndexedDB tárhelyére kerülnek, a lapok metaadatai pedig localStorage-ba.
- Chromium-alapú böngészőkben (HTTPS vagy localhost alatt) a feltöltéskor megjelenő mappaválasztóval a képek a kiválasztott mappán belül a Karpatalja_Atlasza_media/<adatlap_neve>/ almappába is menthetők, sorszámozott fájlnévvel.
- Ha a mappaválasztás nem támogatott vagy megszakad, az IndexedDB-s mentés megmarad.
- A mappába mentés a böngésző biztonsági modellje miatt felhasználói engedélyt kér; a weboldal önállóan nem írhat tetszőleges szervermappába.

ADATMEGŐRZÉS
- A korábbi ka_custom_feature_pages_v1 helyi adatlap-állományt a V2 szerkesztő betölti, így a korábban létrehozott lapok megmaradnak.
- A „Adatlapok mentése” JSON-export a lapok szerkezetét exportálja; a képek bináris állományait külön, a kijelölt mappából kell megőrizni. Az IndexedDB-ben tárolt képek nem kerülnek bele a JSON-ba.
