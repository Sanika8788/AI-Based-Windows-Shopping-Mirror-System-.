ledger = {
    list : function(parrent,did){
        console.log(parrent,did);
        heads = '';
        if($("#"+did).prop('type') != 'select-one'){
            $("#table_field .input").each(function(i,head){
                if($("#"+this.id).prop('checked')) heads += this.id.split('-')[1]+",";
            });
            heads = heads.slice(0,-1);
            $("#menu_title #btn-add").attr("onclick", "frm_ledger.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $.each(heads.split(','), function(i,head){
                type = heads_master[head].type;
                th = `<th>`+heads_master[head].name;
                if(type != 24 && type != 27){
                    th += `<div class="dropdown pull-right" data-order="desc"><button class="btn btn-light btn-sm dropicon mr-2 p-1" aria-expanded="false" data-toggle="dropdown" type="button"><i class="fas fa-filter"></i></button>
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
        if(parrent == -1) parrent="";
        else parrent = 'parrent='+parrent ; 

        callrest("ledger.php", parrent+"&heads=["+heads+"]", 'vgrp', 'GET', false, function(response){
                $.each(response, function(i,ledger){
                if($("#"+did).prop('type') == 'select-one'){
                     html += `<option value="`+ledger.idledger+`">`+ledger.name+`</option>`;
                }else{
                    ans = {};
                    $.each(ledger.heads ,function(i,h){
                        ans[h.head_idhead] = templet.set_input_value('no',h).name;
                       
                    });
                    html += `<tr>`;
                    if(current.split("-")[1] == 6) html += `<td>`+ledger.idledger+`</td>`;
                    else html += `<td><input type="checkbox" /></td>`;
                    $.each(heads.split(','), function(i,head){
                        html += `<td>`+ans[head]+`</td>`; 
                    });
                    html += `<td>
                    <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn-edit btn btn-light text-primary" type="button" onclick="frm_ledger.new(`+ledger.idledger+`);"><i class="fa fa-pencil"></i><button class="btn btn-light text-primary" type="button" onclick="frm_ledger.open(`+ledger.idledger+`,'`+ledger.name+`');"><i class="btn-open far fa-folder-open"></i></button></button><button class="btn btn-light text-danger" type="button" onclick="ledger.delete(`+ledger.idledger+`,'`+did+`');"><i class="btn-delete fas fa-trash-alt"></i></button></div>
                    </td>`;
                    html += `</tr>`;
                }
            });
                if($("#"+did).prop('type') == 'select-one')
                    $("#"+did).html(html);
                else{
                    $("#"+did+" tbody").html(html);
                    document.querySelectorAll(".table-sortable th").forEach(headerCell => {
                        headerCell.addEventListener("click", () => {
                            const tableElement = headerCell.parentElement.parentElement.parentElement;
                            const headerIndex = Array.prototype.indexOf.call(headerCell.parentElement.children, headerCell);
                            const currentIsAscending = headerCell.classList.contains("th-sort-asc");
                    
                            quick.draggable();
                        });
                    });
                }

        });   
    },
    listid : function(id,did){
        // console.log(did);
        heads = '';
        $("#"+did+" .card-body .input").each(function() {
            hid = this.id.split("_")[1];
            heads += hid+",";
            if($("#"+this.id+" input").attr('type') == 'file'){
                $("#"+did+" #ip_"+hid+" img").attr('src', server+'/upload/'+$("#"+did).attr('type')+"/"+templet.get_ptype_id()+"/"+hid+'.png?'+moment().format('ymdhms'));
            }
        });
        heads = heads.slice(0,-1);
        
        callrest("ledger.php", 'id='+id+'&heads=['+heads+']', 'vgrp', 'GET', false, function(response){
            $(response.heads).each(function(h,head){
                templet.set_input_value(did,head);
            });
            $("#"+did+ " #ip_3 .form-control").val(response.code);
            $("#"+did+ " #ip_4 .form-control").val(response.name);
            $("#"+did+ " #ip_29 .form-control").val(response.parent);
        });
        },
    add : function(did){
        tmp = {};
        tmp['id'] = $("#"+did).attr('lid');
        tmp['parrent'] = $("#"+did).attr('parrent');
        tmp['organization'] = $("#"+did).attr('org');
        
        form_data = templet.get_form_data(did,tmp);
        tmp = form_data.tmp;
        heads = form_data.heads;
        files = form_data.files;
        
        tmp = JSON.stringify(tmp);        
        heads = JSON.stringify(heads);
        
        callrest("ledger.php", 'new='+tmp+"&heads="+heads, 'vgrp', 'POST', false, function(response){
            templet.upload(files);
            tid = parseInt($('#'+did+' #tabs .active').attr('id').split('-')[1]) + 1;
            if($('#'+did+' #tabs #t-'+tid).html() != undefined) $('#'+did+' #tabs #t-'+tid).trigger('click');
            else{
                ledger.list($("#"+did).attr('parrent'),'pnl-table');
                $("#add_form").hide();
            }
        });
    },
    search : function(did,parrent,heads){
        search = $("#"+did).val();
        if(search.length > 2){
            template = `<div class="card shadow-sm mb-2">
    <div class="card-body p-1">
        <div class="row">
            <div class="col-10">
                <div class="row">
                    <div class="col">
                        <h6 class="m-0">{{3}} {{4}}</h6>
                    </div>
                    <div class="col-12"><small class="form-text text-muted">{{72}}</small></div>
                    <div class="col-6"><small class="form-text text-muted">{{47}}</small></div>
                    <div class="col-6"><small class="form-text text-success">{{parrent}}</small></div>
                </div>
            </div>
            <div class="col-2"><img src ="`+server+`/upload/71/{{id}}/7.png?`+moment().format('ymdhms')+`"  class="w-100 rounded-lg" onerror="this.onerror=null; this.src='`+server+`/upload/profile.svg'" /></div>
        </div>
    </div>
</div>`;
            html = "";
            $.each(parrent,function(i,p){
                callrest("ledger.php", 'parrent='+p+'&heads=['+heads+']&search='+search, 'vgrp', 'GET', false, function(response){
                    $.each(response,function(j,ledger){
                        tmp = template;
                        tmp = tmp.replaceAll("{{id}}",ledger.idledger);
                        tmp = tmp.replaceAll("{{parrent}}",ledger.parent);
                        $.each(ledger.heads, function(j,head){ 
                            tmp = tmp.replaceAll("{{"+head.head_idhead+"}}" ,head.text);
                        });
                        html += tmp;
                    });
                });
            });
            $("#pnl-search_result > .col-12").html(html);
            $("#pnl-search .dropdown-menu").show();
        }else{
            $("#pnl-search_result > .col-12").html("");
            $("#pnl-search .dropdown-menu").hide();
        }

    },
    delete: function(id,did){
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
                    callrest("ledger.php", 'delete='+id, 'vgrp', 'POST', false, function(response){
                        ledger.list($("#"+did).attr('parrent'),'pnl-table');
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
