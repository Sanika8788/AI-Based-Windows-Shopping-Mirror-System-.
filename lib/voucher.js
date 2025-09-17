voucher = {
    list : function(category,did){
        
        heads = ``;
        if($("#"+did).prop('type') != 'select-one'){
            $("#table_field .input").each(function(i,head){
                if($("#"+this.id).prop('checked')) heads += this.id.split('-')[1]+",";
            });
            heads = heads.slice(0,-1);
            $("#menu_title #btn-add").attr("onclick", "frm_voucher.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $.each(heads.split(','), function(i,head){
                type = heads_master[head].type;
                
                th = `<th>`+heads_master[head].name;
                if(type != 24 && type != 27){
                    th += `<div class="dropdown pull-right"><button class="btn btn-light btn-sm dropicon mr-2 p-1" aria-expanded="false" data-toggle="dropdown" type="button"><i class="fas fa-filter"></i></button>
                    <div class="dropdown-menu p-1">`;
                    if(type == 25 || type == 23 || type == 12){
                        th += `<select>
                                    <optgroup label="Search in `+heads_master[head].name+`">`;
                        $(heads_master[head].list).each(function(h,list){
                            th += `<option value="`+list.name+`">`+list.name+`</option>`;
                        });
                        th += `</optgroup> </select>`;
                    }else{
                       th += `<input class="pull-left mt-1 columnSearch"" onkeyup=quick.filterTable() type="text"  placeholder="Search in `+heads_master[head].name+` "/>`; 
                    }
                    th += `</div></div>`;
                }
                th += `</th>`;
                $("#"+did+" table thead tr").append(th);
            });
            $("#"+did+" table thead tr").append(`<th></th>`);
            html=``;
        }else{
             html=`<option value='0' selected >Select One</option>`;
         }
        callrest("voucher.php", "heads=["+heads+"]", 'vgrp',  'GET', false, function(response){
            
                $.each(response, function(i,voucher){
                if($("#"+did).prop('type') == 'select-one'){
                     html += `<option  value="`+voucher.idvoucher+`">`+voucher.name+`</option>`;
                }else{
                    ans = {};
                    $.each(voucher.heads,function(i,h){
                        console.log(h);
                        ans[h.head_idhead] = templet.set_input_value('no',h).name;
                        
                    });
                    html += `<tr>`;
                    html += `<td><input type="checkbox"></td>`;
                    $.each(heads.split(','), function(i,head){
                        if(head == 3) ans[head] = voucher.code;
                        if(head == 24) ans[head] = voucher.date;
                        if(head == 31) ans[head] = voucher.by_name;
                        if(head == 32) ans[head] = voucher.to_name;
                        if(head == 33) ans[head] = voucher.amount;
                        if(head == 34) ans[head] = voucher.description ;
                        if(head == 35) ans[head] = voucher.category_name;
                        if(head == 36) ans[head] = voucher.status_name;
                        html += `<td>`+ans[head]+`</td>`; 
                    });
                    html += `<td> 
                    <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="frm_voucher.new(`+voucher.idvoucher+`);"><i class="fa fa-pencil"></i><button class="btn btn-light text-primary" type="button" onclick="frm_voucher.open(`+voucher.idvoucher+`,'`+voucher.code+`');"><i class="far fa-folder-open"></i></button></button><button class="btn btn-light text-danger" type="button" onclick="voucher.delete(`+voucher.idvoucher+`,'`+did+`');"><i class="fas fa-trash-alt"></i></button></div>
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
    listid : function(id,did){
        console.log(id,did);
        heads = '';
        $("#"+did+" .card-body .input").each(function() {
            hid = this.id.split("_")[1];
            heads += hid+",";
        });
        heads = heads.slice(0,-1);
        
        callrest("voucher.php", 'id='+id+'&heads=['+heads+']', 'vgrp', 'GET',   false, function(response){
             console.log(response);
            $(response.heads).each(function(h,head){
                templet.set_input_value(did,head);
            });
            $("#"+did+ " #ip_3 .form-control").val(response[0].code);
            $("#"+did+ " #ip_31 .form-control").val(response[0].by);
            $("#"+did+ " #ip_24 .form-control").val(response[0].date.replace(' ', 'T'));
            $("#"+did+ " #ip_32 .form-control").val(response[0].to);
            $("#"+did+ " #ip_33 .form-control").val(response[0].amount);
            $("#"+did+ " #ip_34 .form-control").val(response[0].description);
            $("#"+did+ " #ip_35 .form-control").val(response[0].category);
            $("#"+did+ " #ip_36 .form-control").val(response[0].status);
        });
    },
    add : function(did){
        tmp = {};
        tmp['id'] = $("#"+did).attr('vid');
        //tmp['parrent'] = $("#"+did).attr('parrent');
        tmp['organization'] = $("#"+did).attr('org');
        
        form_data = templet.get_form_data(did,tmp);
        tmp = form_data.tmp;
        heads = form_data.heads;
        files = form_data.files;
       
        tmp = JSON.stringify(tmp);        
        heads = JSON.stringify(heads); 
        
        
        callrest("voucher.php", 'new='+tmp+"&heads="+heads, 'vgrp', 'POST', false, function(response){
            templet.upload(files);
            tid = parseInt($('#'+did+' #tabs .active').attr('id').split('-')[1]) + 1;
            if($('#'+did+' #tabs #t-'+tid).html() != undefined) $('#'+did+' #tabs #t-'+tid).trigger('click');
            else{
                voucher.list($("#"+did).attr('parent'),'pnl-table');
                $("#add_form").hide();
            }
        });
        //voucher.list($("#"+did).attr('parent'),'pnl-table');
    },
    delete : function(id,did){
        Swal.fire({
            title: 'Are you sure?',
            text: "Type DELETE to confirm",
            icon: 'warning',
            input: 'text',
            inputPlaceholder: 'Type DELETE',
            inputValidator: (value) => {
                if (value !== "DELETE") {
                    return 'You need to type DELETE to confirm'
                }
            },
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
            preConfirm: (value) => {
                if (value === "DELETE") {
                    callrest("voucher.php", 'delete='+id, 'vgrp', 'POST', false, function(response){
                        voucher.list($("#"+did).attr('parent'),'pnl-table');
                        $("#add_form").hide();
                    });
                    return true;
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                // Execute your delete action here if confirmed
                console.log('Item deleted');
                // Example: call your delete function
                deleteItem();
            } else {
                console.log('Delete action was canceled');
            }
        });
       
    }    
}