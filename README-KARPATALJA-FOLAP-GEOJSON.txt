KÁRPÁTALJA FŐLAP ÉS GEOJSON-KÖNYVTÁR

ÚJ ELEMEK
- A földrajzi térképen bal oldali „Kárpátalja” főlap menü jelenik meg.
- Témakörök: Közigazgatás, Domborzat, Geológia, Geomorfológia, Vízrajz, Éghajlat, Talaj, Növényzet.
- A „GeoJSON hozzáadása” gombbal GeoJSON Feature vagy FeatureCollection tölthető fel.
- A feltöltött fájl neve megadható, a GeoJSON tartalma IndexedDB-be mentődik, így ugyanazon webhelyen később újra megnyitható.
- A mentett rétegek a főlap GeoJSON-listájából bármikor megnyithatók.
- Az Admin felület új „Kárpátalja főlap · GeoJSON alapréteg” menüpontjában egy réteg alapértelmezettként jelölhető.
- A kiválasztott alapréteg a földrajzi térkép következő betöltésekor automatikusan megnyílik.

TÁROLÁS ÉS KORLÁTOK
- A fájlok IndexedDB-ben tárolódnak a böngésző adott webhely-originjén belül, nem hagyományos fájlrendszer-mappában.
- A mentés ugyanazon domain/protokoll/port alatt érhető el. Másik böngészőre vagy eszközre nem szinkronizálódik.
- Központi, minden felhasználó számára elérhető fájltárhoz szerveroldali backend és jogosultságkezelés szükséges.
- A réteg alapértelmezettként kijelölése localStorage-ban történik ugyanazon webhelyen.
