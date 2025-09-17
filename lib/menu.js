menu = {
    list: function(did){
        console.log(did);
        if($("#"+did).prop('type') != 'select-one'){
            $("#menu_title #btn-add").attr("onclick", "frm_menu.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $("#"+did+" table thead tr").append(`<th>Name</th>`);
            $("#"+did+" table thead tr").append(`<th>type</th>`);
            $("#"+did+" table thead tr").append(`<th>Parrent</th>`);
            $("#"+did+" table thead tr").append(`<th>Template</th>`);
            $("#"+did+" table thead tr").append(`<th>Icon</th>`);
            $("#"+did+" table thead tr").append(`<th></th>`);
             html=``;
        }else{
             html=`<option value='0' selected >Master</option>`;
        }
        callrest("menu.php",'', 'vgrp', 'GET', false, function(response){
           
            $.each(response, function(i,menu){
                typeMatch = menu.url.match(/"type":"(\d+)"/);
                type = typeMatch ? typeMatch[1] : 'N/A';
                grpMatch = menu.url.match(/"grp":"(\d+)"/);
                grp = grpMatch ? grpMatch[1] : 'N/A'; 
                templateMatch = menu.url.match(/"template":"(\d+)"/);
                template = templateMatch ? templateMatch[1] : 'N/A'; 
                if($("#"+did).prop('type') == 'select-one'){
                     html += `<option value="`+menu.idmenu+`" selected>`+menu.name+`</option>`;
                }else{
                    html += `<tr>`;
                    if(current.split("-")[1] == 6) html += `<td>`+menu.idmenu+`</td>`;
                    else html += `<td><input type="checkbox" /></td>`;
                    html += `<td>`+menu.name+`</td>`;
                    html += `<td>`+type+`</td>`;
                    html += `<td>`+grp+`</td>`;
                    html += `<td>`+template+`</td>`;
                    html += `<td>`+menu.description+`</td>`;
                    html += `<td>
        <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="frm_menu.new(`+menu.idmenu+`);"><i class="fa fa-pencil"></i></button><button class="btn btn-light text-danger" type="button" onclick="menu.delete(`+menu.idmenu+`,'`+did+`');"><i class="fas fa-trash-alt"></i></button></div>
    </td>`;
                    html += `</tr>`;
                }     
            });
            if($("#"+did).prop('type') == 'select-one')
                $("#"+did).html(html);
            else
                $("#"+did+" tbody").html(html);
        });
    },
    listid: function(id,did){
        console.log(did);
         callrest("menu.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            $("#"+did+" #txt-name").val(response.name);
             $("#"+did+" #lst-page-type").val(response.url.type).trigger('change');
             
             if(response.url.type == "73" ) $("#"+did+" #lst-option-grp").val(response.url.grp);
             if(response.url.type == "71" ) $("#"+did+" #lst-ledger-grp").val(response.url.grp);
             if(response.url.type == "70" ) $("#"+did+" #lst-org-grp").val(response.url.grp);
             $("#"+did+" #lst-page-template").val(response.url.template);
            $("#"+did+" #txt-desc").val(response.description);
         });
   
    },
    add : function(did){
        tmp = {};
        tmp['id'] = $("#"+did).attr('mid');
        tmp['code'] = $("#"+did+" #txt-code").val();
        tmp['name'] = $("#"+did+" #txt-name").val();
        tmp['description'] = $("#"+did+" #txt-desc").val();
        
        tmp['url'] = {};
        tmp['url']['type'] = $("#"+did+" #lst-page-type").val();
        if( tmp['url']['type'] == "73") tmp['url']['grp'] = $("#"+did+" #lst-option-grp").val();
        if( tmp['url']['type']  == "71") tmp['url']['grp'] = $("#"+did+" #lst-ledger-grp").val();
        if( tmp['url']['type'] == "72") tmp['url']['grp'] = $("#"+did+" #lst-option-grp").val();
        if( tmp['url']['type'] == "70") tmp['url']['grp'] = $("#"+did+" #lst-org-grp").val();
        tmp['url']['template'] = $("#"+did+" #lst-page-template").val();
        tmp['url'] = JSON.stringify(tmp['url']);
        tmp = JSON.stringify(tmp);
     
        callrest("menu.php", 'new='+tmp, 'vgrp', 'POST', false, function(response){
            menu.list('pnl-table');
            $("#"+did).hide();
        });  
    },
    delete : function(id,did){
        callrest("menu.php", 'delete='+id, 'vgrp', 'POST', false, function(response){
            menu.list('pnl-table');
        });  
    },
    open_menu : function(i){
        temp = menus[i].url;
        $("#menu_title .card-title").html(menus[i].name);
        $("#menu_title").attr('type',menus[i].url.type);
        $("#menu_title").attr('tid',menus[i].url.template);
        $("#menu_title").attr('parent',menus[i].url.grp); 
        $("#menu_title").attr('permission',menus[i].permission);
        if(menus[i].url.template) templet.get_template_heads(menus[i].url.template,"table_field #fields");
        $(".page").hide();
        $("#pnl-table").show();
        
        switch(menus[i].url.type){
            case "73" :
                frm_option.open(menus[i].url.grp,'Home');
                break;
            case "71" :
                frm_ledger.open(menus[i].url.grp,'Home');
                break;
            case "72" :
                console.log(menus[i].url.grp);
                frm_voucher.open(menus[i].url.grp,'Home');
                break;
            case "101" :
                menu.list('pnl-table');
                break;
            case "70" :
            frm_organization.open(menus[i].url.grp,'Home');
                break;
            case "102" :
                ihead.list('pnl-table');
                break;
            case "103" :
                templet.list('pnl-table');
                break;
            case "108" :
                dashboard.load();
                break;
            case "114" :
                accounting.load();
                break;
            default :
                Swal.fire("Unknown Menu !", "Please contact your support team !","error"); 
        }

        // if(menus[i].permission.charAt(0) == 1) $("#menu_title #btn-add").show(); 
        // else $("#menu_title #btn-add").hide();

        // if(menus[i].permission.charAt(1) == 1) $("#content #pnl-table").show();
        // else $("#content #pnl-table").hide();

        // if(menus[i].permission.charAt(2) == 1) $("#content #pnl-table .btn-edit").show();
        // else $("#content #pnl-table .btn-edit").hide();

        // if(menus[i].permission.charAt(3) == 1) $("#content #pnl-table .btn-delete").show();
        // else $("#content #pnl-table .btn-delete").hide();

        // if(menus[i].permission.charAt(4) == 1) $("#content #pnl-table .btn-open").show();
        // else $("#content #pnl-table .btn-open").hide();
        $("#menu").toggle();
    }
}
    