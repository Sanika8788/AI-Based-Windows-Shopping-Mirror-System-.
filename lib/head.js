ihead = {
    list: function(did){
        console.log(did);   
        if($("#"+did).prop('type') != 'select-one'){
            $("#menu_title #btn-add").attr("onclick", "frm_ihead.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $("#"+did+" table thead tr").append(`<th>Name</th>`);
            $("#"+did+" table thead tr").append(`<th>Input category</th>`);
            $("#"+did+" table thead tr").append(`<th>Option</th>`);
            $("#"+did+" table thead tr").append(`<th>Ledger</th>`);
            $("#"+did+" table thead tr").append(`<th>Organization</th>`);
            $("#"+did+" table thead tr").append(`<th>Description</th>`);
            $("#"+did+" table thead tr").append(`<th></th>`);
            html=``;
        }else{
            html=``;
        }
        callrest("head.php",'', 'vgrp', 'GET', false, function(response){
            // console.log(response);
            $.each(response, function(i, ihead){
                if($("#"+did).prop('type') == 'select-one'){
                    html += `<option value="`+ihead.idhead+`">`+ihead.name+`</option>`;
                }else{
                    html += `<tr>`;
                    if(current.split("-")[1] == 6) html += `<td>`+ihead.idhead+`</td>`;
                    else html += `<td><input type="checkbox" /></td>`;
                    html += `<td>`+ihead.name+`</td>`;
                    html += `<td>`+ihead.input_category_name+`</td>`;
                    html += `<td>`+ihead.option_parent_name+`</td>`;
                    html += `<td>`+ihead.ledger_parent_name+`</td>`;
                    html += `<td>`+ihead.orgnization_parent_name+`</td>`;
                    html += `<td>`+ihead.description+`</td>`;
                    html += `<td>
        <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="frm_ihead.new(`+ihead.idhead+`);"><i class="fa fa-pencil"></i></button><button class="btn btn-light text-danger" type="button" onclick="ihead.delete(`+ihead.idhead+`,'`+did+`');"><i class="fas fa-trash-alt"></i></button></div>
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
    listid: function(id, did){
        console.log(did);
        callrest("head.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            $("#"+did+" #txt-name").val(response.name);
            $("#"+did+" #lst-inp-cat").val(response.input_category);
            $("#add_head_form #lst-inp-cat").trigger("change");
            $("#"+did+" #lst-grp-op").val(response.option_parent);
            $("#"+did+" #lst-led-par").val(response.ledger_parent);
            $("#"+did+" #lst-org-par").val(response.orgnization_parent);
            $("#"+did+" #txt-desc").val(response.description);
        });
    },
    add: function(did){
        var tmp = {};
        tmp['id'] = $("#"+did).attr('hid');
        tmp['name'] = $("#"+did+" #txt-name").val();
        tmp['input_category'] = $("#"+did+" #lst-inp-cat").val();
        ihead.show_grp(tmp['input_category']);
        
        if(tmp['input_category'] == 12) tmp['option_parrent'] = $("#"+did+" #lst-grp-op").val();
        if(tmp['input_category'] == 25) tmp['ledger_parrent'] = $("#"+did+" #lst-led-par").val();
        if(tmp['input_category'] == 23) tmp['orgnization_parrent'] = $("#"+did+" #lst-org-par").val();
        
        if($("#"+did+" #txt-desc").val() != 0) tmp['description'] = $("#"+did+" #txt-desc").val();
        tmp = JSON.stringify(tmp);
        
        callrest("head.php", 'new='+tmp, 'vgrp', 'POST', false, function(response){
            ihead.list('pnl-table');
            $("#"+did).hide();
        });  
    },
    
    show_grp : function(did){
        grp = $("#"+did+" #lst-inp-cat").val();
        
        switch(grp){
            case "12" :
                $("#"+did+ " #pnl-option").show();
                $("#"+did+ " #pnl-ledger").hide();
                $("#"+did+ " #pnl-org").hide();
            break;
            
            case "25" :
                $("#"+did+ " #pnl-option").hide();
                $("#"+did+ " #pnl-ledger").show();
                $("#"+did+ " #pnl-org").hide();
            break;
            
            case "23" :
                $("#"+did+ " #pnl-option").hide();
                $("#"+did+ " #pnl-ledger").hide();
                $("#"+did+ " #pnl-org").show();
            break;
            
            default :
                $("#"+did+ " #pnl-option").hide();
                $("#"+did+ " #pnl-ledger").hide();
                $("#"+did+ " #pnl-org").hide();       
        }
    },
    delete: function(id, did){
        callrest("head.php", 'delete='+id, 'vgrp', 'DELETE', false, function(response){
            ihead.list('pnl-table');
        });  
    }
}
