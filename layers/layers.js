var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_Jaringan_Transportasi_1 = new ol.format.GeoJSON();
var features_Jaringan_Transportasi_1 = format_Jaringan_Transportasi_1.readFeatures(json_Jaringan_Transportasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jaringan_Transportasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jaringan_Transportasi_1.addFeatures(features_Jaringan_Transportasi_1);
var lyr_Jaringan_Transportasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jaringan_Transportasi_1, 
                style: style_Jaringan_Transportasi_1,
                popuplayertitle: 'Jaringan_Transportasi',
                interactive: true,
                title: '<img src="styles/legend/Jaringan_Transportasi_1.png" /> Jaringan_Transportasi'
            });
var format_servicearea800sasa_2 = new ol.format.GeoJSON();
var features_servicearea800sasa_2 = format_servicearea800sasa_2.readFeatures(json_servicearea800sasa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_servicearea800sasa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_servicearea800sasa_2.addFeatures(features_servicearea800sasa_2);
var lyr_servicearea800sasa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_servicearea800sasa_2, 
                style: style_servicearea800sasa_2,
                popuplayertitle: 'service area 800 sasa',
                interactive: true,
                title: '<img src="styles/legend/servicearea800sasa_2.png" /> service area 800 sasa'
            });
var format_servicearea400sasa_3 = new ol.format.GeoJSON();
var features_servicearea400sasa_3 = format_servicearea400sasa_3.readFeatures(json_servicearea400sasa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_servicearea400sasa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_servicearea400sasa_3.addFeatures(features_servicearea400sasa_3);
var lyr_servicearea400sasa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_servicearea400sasa_3, 
                style: style_servicearea400sasa_3,
                popuplayertitle: 'service area 400 sasa',
                interactive: true,
                title: '<img src="styles/legend/servicearea400sasa_3.png" /> service area 400 sasa'
            });
var format_Halte_4 = new ol.format.GeoJSON();
var features_Halte_4 = format_Halte_4.readFeatures(json_Halte_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_4.addFeatures(features_Halte_4);
var lyr_Halte_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_4, 
                style: style_Halte_4,
                popuplayertitle: 'Halte',
                interactive: true,
    title: 'Halte<br />\
    <img src="styles/legend/Halte_4_0.png" /> Halte Ahmad Dahlan<br />\
    <img src="styles/legend/Halte_4_1.png" /> Halte Imam Bonjol<br />\
    <img src="styles/legend/Halte_4_2.png" /> Halte Permata Hijau<br />\
    <img src="styles/legend/Halte_4_3.png" /> Halte Semampir<br />\
    <img src="styles/legend/Halte_4_4.png" /> Halte Semeru<br />' });
var group_group2 = new ol.layer.Group({
                                layers: [lyr_servicearea800sasa_2,lyr_servicearea400sasa_3,lyr_Halte_4,],
                                fold: 'open',
                                title: 'group2'});
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'group1'});

lyr_Positron_0.setVisible(true);lyr_Jaringan_Transportasi_1.setVisible(true);lyr_servicearea800sasa_2.setVisible(true);lyr_servicearea400sasa_3.setVisible(true);lyr_Halte_4.setVisible(true);
var layersList = [lyr_Positron_0,lyr_Jaringan_Transportasi_1,group_group2];
lyr_Jaringan_Transportasi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'ORDE01': 'ORDE01', 'ORDE02': 'ORDE02', 'ORDE03': 'ORDE03', 'ORDE04': 'ORDE04', 'JNSRSR': 'JNSRSR', 'STSJRN': 'STSJRN', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_servicearea800sasa_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'Jangkauan': 'Jangkauan', 'Jangkauan2': 'Jangkauan2', 'type': 'type', 'start': 'start', });
lyr_servicearea400sasa_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', 'Jangkauan': 'Jangkauan', 'Jangkauan2': 'Jangkauan2', 'type': 'type', 'start': 'start', });
lyr_Halte_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', });
lyr_Jaringan_Transportasi_1.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': '', 'ORDE02': '', 'ORDE03': '', 'ORDE04': '', 'JNSRSR': '', 'STSJRN': '', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', });
lyr_servicearea800sasa_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', 'Jangkauan': 'TextEdit', 'Jangkauan2': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_servicearea400sasa_3.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', 'Jangkauan': '', 'Jangkauan2': '', 'type': '', 'start': '', });
lyr_Halte_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'REMARK': 'TextEdit', });
lyr_Jaringan_Transportasi_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'header label - visible with data', 'ORDE01': 'no label', 'ORDE02': 'no label', 'ORDE03': 'no label', 'ORDE04': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_servicearea800sasa_2.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'Jangkauan': 'no label', 'Jangkauan2': 'inline label - always visible', 'type': 'no label', 'start': 'no label', });
lyr_servicearea400sasa_3.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'no label', 'REMARK': 'no label', 'Jangkauan': 'inline label - always visible', 'Jangkauan2': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Halte_4.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'inline label - always visible', 'REMARK': 'no label', });
lyr_Halte_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});