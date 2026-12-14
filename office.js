// Poświata jest widoczna wyłącznie dla osoby, która weszła do strefy.
WA.onInit().then(() => {
    const layer = "ZielonaPoswiata";
    WA.room.area.onEnter("gendruk").subscribe(() => WA.room.showLayer(layer));
    WA.room.area.onLeave("gendruk").subscribe(() => WA.room.hideLayer(layer));
});
