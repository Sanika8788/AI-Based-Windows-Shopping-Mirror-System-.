quick = {
    date_iptostring :function(inputDateTime){ 
        
         date = new Date(inputDateTime);
         year = date.getFullYear();
         month = ('0' + (date.getMonth() + 1)).slice(-2);
         day = ('0' + date.getDate()).slice(-2);
         hours = ('0' + date.getHours()).slice(-2);
         minutes = ('0' + date.getMinutes()).slice(-2);
         seconds = ('0' + date.getSeconds()).slice(-2);
         formattedDateTime = year + month + day + hours + minutes + seconds;
        return formattedDateTime;

    },
    date_print : function(date){
        date = date.split(' ');
        d = date[0].split('-')[2];
        m = date[0].split('-')[1];
        y = date[0].split('-')[0];
        t = date[1].split(':')[0] + ':' + date[1].split(':')[1];
        return d + '-' + m + '-' + y +' ' + t;
    },
    set_date : function(did,now){
        var today = new Date().toISOString().split('T')[0];
        $('#'+did).val(today);
        console.log(today);
        return today;
    },
    excel_export : function(){
        var wb = XLSX.utils.book_new();
        var table = document.getElementById('pnl-table');
        var ws = XLSX.utils.table_to_sheet(table);
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
        XLSX.writeFile(wb, 'TableData.xlsx');
    },
    pdf_export : function(){
        name = "list of "+$("#menu_title .card-title").html();
        $("#table h3").html(name);
        $("#table h3").show();
        const { jsPDF } = window.jspdf;
        const table = document.getElementById('table');
        html2canvas(table, { scale: 2 }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 295; // A4 height in mm
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;

            const doc = new jsPDF('p', 'mm', 'a4');
            let position = 0;

            doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
            position -= pageHeight;
            doc.addPage();
            doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            }
            doc.save(name+'.pdf');
            $("#table h3").hide();
      });
    },
    filterTable : function(){
        $('.columnSearch').on('keyup', function() {
            var index = $(this).closest('th').index(); 
            var value = $(this).val().toLowerCase(); 
          
            $('#pnl-table tbody tr').filter(function() {
                $(this).toggle($(this).find('td').eq(index).text().toLowerCase().indexOf(value) > -1 || value === '');
            });
        });
    },
    draggable : function(){
            // (PART A) GET TABLE ROWS, EXCLUDE HEADER ROW
            
            var all = document.querySelectorAll("#pnl-table tr:not(:first-of-type)");
            console.log(all);
            // (PART B) "CURRENT ROW BEING DRAGGED"
            var dragged;
          
            // (PART C) DRAG-AND-DROP MECHANISM
            for (let tr of all) {
              // (C1) ROW IS DRAGGABLE
              tr.draggable = true;
          
              // (C2) ON DRAG START - SET "CURRENTLY DRAGGED" & DATA TRANSFER
              tr.ondragstart = e => {
                dragged = tr;
                e.dataTransfer.dropEffect = "move";
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/html", tr.innerHTML);
              };
          
              // (C3) PREVENT DRAG OVER - NECESSARY FOR DROP TO WORK
              tr.ondragover = e => e.preventDefault();
          
              // (C4) ON DROP - "SWAP ROWS"
              tr.ondrop = e => {
                e.preventDefault();
                if (dragged != tr) {
                  dragged.innerHTML = tr.innerHTML;
                  tr.innerHTML = e.dataTransfer.getData("text/html");
                }
              };
          
              // (C5) COSMETICS - HIGHLIGHT ROW "ON DRAG HOVER"
              tr.ondragenter = () => tr.classList.add("hover");
              tr.ondragleave = () => tr.classList.remove("hover");
              tr.ondragend = () => {
                for (let r of all) { r.classList.remove("hover"); }
              };
            }
        
    }                    
}

$('.sub-tabs button').on('click',function()
{
    $(".sub-tabs button").removeClass("btn-primary").addClass("btn-secondary");
    $(this).ad,dClass("btn-primary").removeClass("btn-secondary");
});
