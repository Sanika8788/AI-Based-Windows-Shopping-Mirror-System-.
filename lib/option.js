option = {
    list: function(parrent, did){
        // console.log(parrent,did ,$("#"+did).prop('type') );
        if($("#"+did).prop('type') != 'select-one'){
            $("#menu_title #btn-add").attr("onclick", "frm_option.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $("#"+did+" table thead tr").append(`<th>Code</th>`);
            $("#"+did+" table thead tr").append(`<th>Name</th>`);
            $("#"+did+" table thead tr").append(`<th>Counter</th>`);
            $("#"+did+" table thead tr").append(`<th>Description</th>`);
            $("#"+did+" table thead tr").append(`<th></th>`);
             html=``;
        }else{
             html=`<option value='0' selected >Select One</option>`;
        }

        if(parrent == -1) parrent="";
        else parrent = 'parrent='+parrent;
        
        callrest("option.php", parrent, 'vgrp', 'GET', false, function(response){
           
            $.each(response, function(i,option){
                if($("#"+did).prop('type') == 'select-one'){
                     html += `<option value="`+option.idoption+`">`+option.name+`</option>`;
                }else{
                    html += `<tr>`;
                    if(current.split("-")[1] == 6) html += `<td>`+option.idoption+`</td>`;
                    else html += `<td><input type="checkbox" /></td>`;
                    html += `<td>`+option.code+`</td>`;
                    html += `<td>`+option.name+`</td>`;
                    html += `<td>`+option.counter+`</td>`;
                    html += `<td>`+option.description+`</td>`;
                    html += `<td>
        <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="frm_option.new(`+option.idoption+`);"><i class="fa fa-pencil"></i></button><button class="btn btn-light text-primary" type="button" onclick="frm_option.open(`+option.idoption+`,'`+option.name+`');"><i class="far fa-folder-open"></i></button><button class="btn btn-light text-danger" type="button" onclick="option.delete(`+option.idoption+`,'`+did+`');"><i class="fas fa-trash-alt"></i></button></div>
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
         callrest("option.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            $("#"+did+" #txt-code").val(response.code);
            $("#"+did+" #txt-name").val(response.name);
            $("#"+did+" #txt-counter").val(response.counter);
            $("#"+did+" #txt-desc").val(response.description);
         });
   
    },
    
    add : function(did){
        tmp = {};
        tmp['id'] = $("#"+did).attr('oid');
        tmp['code'] = $("#"+did+" #txt-code").val();
        tmp['name'] = $("#"+did+" #txt-name").val();
        tmp['counter'] = $("#"+did+" #txt-counter").val();
        tmp['description'] = $("#"+did+" #txt-desc").val();
        tmp['parrent'] = $("#"+did+" #lst-page-grp").val();
        tmp['json'] = {};
        tmp['json']['color'] = "#fff";
        tmp['json']['icon'] = "";
        tmp['json'] = JSON.stringify(tmp['json']);
        tmp = JSON.stringify(tmp);
        callrest("option.php", 'new='+tmp, 'vgrp', 'POST', false, function(response){
            console.log($("#"+did).attr('parent'));
            option.list($("#menu_title").attr('parent'),'pnl-table');
            $("#"+did).hide();
        }); 
        $("#"+did)[0].reset(); 
    },
    delete : function(id,did){
        callrest("option.php", 'delete='+id, 'vgrp', 'POST', false, function(response){
            option.list($("#menu_title").attr('parent'),did);
        });  
    }
}
    