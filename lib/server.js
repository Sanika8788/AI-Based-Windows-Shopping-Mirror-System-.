var server = "https://demo.imjobready.com/tosp/rest/";
//var server = "http://10.42.0.4/demo/fw12/rest/";
var app_name = 'tosp';

//var response = "";
var templateHtml = "";
var html = "";
var div = "";
var temp = "";
var role = 159;

var passhtml = '';

var profile = {};
var menus = {};
var option_master = {};
var role_master = {};
var ledger_master = {};
var heads_master = {};
var current_designation = {};

$(document).ready(function(){
   // cms.load_menu(51);

    $("#login #logo").attr("src",server+'upload/logo.png');
    $('.select2').select2({ width:'100%' });
    $(' #txt_search').on('keyup', function() {
        var value = $(this).val().toLowerCase(); 
        $('#pnl-table tbody tr').filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });
    login.chk_login();
    quill.load();
});

function callrest(url, send, storage, type, external, callback){
    //console.log('rest call : '+url+"?"+send);
    
    if(!type) type = 'GET';
	if(!external) external = false;
    
	if(!external){
		url = server+url;
	}
	
    $.ajax({
        type: type,
        crossDomain: true,
        url: url,
        dataType: "json",
        async   : false,
        cache   : true,
        data    : send,
        success: function(json){
            //console.log(json);
            var response = json;
            localStorage.setItem(app_name + "_" + storage, JSON.stringify(response));
            if (callback && typeof callback === 'function') {
                callback(response); 
            }
        },
        error: function(XMLHttpRequest, textStatus, errorThrown) {
        },
        parseError: function(jqXHR, exception) {
            console.error("Parsing error:", exception);
        }
    });
}

async function file_upload(id, head, type, file_data,ext) {
    console.log(file_data);
    const formData = new FormData();
    
    // Append required data to the form
    formData.append('id', id);
    formData.append('head', head);
    formData.append('ptype', type);
    formData.append('ext', ext);
    formData.append('file', file_data); // Assuming file_data is a File object

    try {
        // Send POST request to server with form data
        const response = await fetch(server + 'upload.php', {
            method: 'POST',
            body: formData
        });

        // Check if the upload was successful
        if (response.ok) {
            const result = await response.json();
            console.log('File uploaded successfully:', result);
            return result;
        } else {
            console.error('Upload failed:', response.statusText);
        }
    } catch (error) {
        console.error('Error during file upload:', error);
    }
}


function count(arr){
    var count = 0;
    $.each(arr, function(i, ar){
         count++; 
    });
    return count;
}