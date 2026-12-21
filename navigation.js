function supportGuide(){
let rows=t(['Structural work • Verify the covered defect and start date against your agreement.','Waterproofing • Identify the treatment area and installation system. Keep product records.','Interiors • Record the component and hardware brand.','Workmanship • Name the trade, describe the issue and attach dated photos.','When requesting help, include your project reference and the first date you observed the issue.'],['संरचना • समझौते में शामिल दोष और शुरुआत की तारीख देखें।','वॉटरप्रूफिंग • क्षेत्र, प्रणाली और उत्पाद का रिकॉर्ड रखें।','इंटीरियर • घटक और ब्रांड का नाम लिखें।','कारीगरी • काम, समस्या और तारीख वाली तस्वीरें जोड़ें।','प्रोजेक्ट और समस्या की पहली तारीख शामिल करें।'])
download(rows.join('\n\n'))
}
function directionKeys(e){
 if(dlg.open||e.target.closest('input,textarea,select'))return
 if(e.key==='Escape'&&route!=='home')location.hash='home'
}
addEventListener('keydown',directionKeys)
