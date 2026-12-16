KÁRPÁTALJA ATLASZA – INTERAKTÍV ADATLAP FEJLESZTÉS

A frontend/geography.html térképes felületén jobb oldali, fehér hátterű információs panel jelent meg.

Használat:
1. Nyisd meg a frontend/geography.html oldalt a projekt szokásos módján.
2. Kattints a térképen egy járásra vagy egy betöltött/importált GeoJSON objektumra.
3. A jobb oldali panelen megjelennek az objektum GeoJSON attribútumai, csoportosítva.
4. Minden attribútum mellett található „Részletek” hivatkozás. Erre kattintva külön részletes táblázat nyílik meg.
5. A részletes táblázat a kiválasztott érték mellett megjeleníti az objektumhoz tartozó forrás-, URL-, év- és oldalszám mezőket is, amennyiben ilyen attribútumok szerepelnek a GeoJSON-ban.

Fontos adatkorlát:
A projektbe jelenleg beépített karpatalja-jarasok.geojson 6 járási poligont tartalmaz (Técsői, Ungvári, Munkácsi, Beregszászi, Huszti, Rahói). Ezért a panel jelenleg járási szintű adatokat mutat. Településenkénti címer, zászló, lakosság, koordináta és egyéb települési mezők megjelenítéséhez külön települési GeoJSON vagy települési adatállomány szükséges. A felület fel van készítve arra, hogy az ilyen betöltött GeoJSON objektumok attribútumait is megjelenítse.

A fejlesztés nem írja át a GeoJSON eredeti attribútumait, és nem talál ki hiányzó adatokat vagy forráshivatkozásokat.
