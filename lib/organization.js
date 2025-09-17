organization = {
    list: function(parent, did) {
        console.log(parent,did);
        heads = '';
        if($("#" + did).prop('type') != 'select-one') {
            $("#table_field .input").each(function(i, head) {
                if($("#" + this.id).prop('checked')) heads += this.id.split('-')[1] + ",";
            });
            heads = heads.slice(0, -1);
            $("#menu_title #btn-add").attr("onclick", "frm_organization.new(0)");
            $("#" + did + " table thead tr").html(`<th class="sm"></th>`);
            $.each(heads.split(','), function(i,head){
                type = heads_master[head].type;
                console.log(type);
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
            $("#" + did + " table thead tr").append(`<th></th>`);
            html = ``;
        } else {
            html = `<option value='0' selected>Select One</option>`;
        }
        if(parent == -1) parent="";
        else parent = 'parent='+parent ;

        callrest("organization.php", parent + "&heads=[" + heads + "]", 'vgrp', 'GET', false, function(response) {
            $.each(response, function(i, organization) {
                if($("#" + did).prop('type') == 'select-one') {
                    html += `<option value=" `+ organization.idorganization + `"> `+ organization.name +` </option>`;
                } else {
                    ans = {};
                    $.each(organization.heads ,function(i,h){
                        ans[h.head_idhead] = templet.set_input_value('no',h).name;
                        console.log(templet.set_input_value('no',h));
                    });
                    html += `<tr>`;
                    if(current.split("-")[1] == 6) html += `<td>`+organization.idorganization+`</td>`;
                    else html += `<td><input type="checkbox" /></td>`;
                    $.each(heads.split(','), function(i,head){
                        html += `<td>`+ans[head]+`</td>`; 
                    });
                    html += `<td>
                    <div class="btn-group btn-group-sm raw_action" role="group">
                        <button class="btn btn-light text-primary" type="button" onclick="frm_organization.new(` + organization.idorganization + `);">
                            <i class="fa fa-pencil"></i>
                        </button>
                        <button class="btn btn-light text-primary" type="button" onclick="frm_organization.open(`+ organization.idorganization +`,'`+ organization.name +`');">
                            <i class="far fa-folder-open"></i>
                        </button>
                        <button class="btn btn-light text-danger" type="button" onclick="organization.delete(` + organization.idorganization +` ,'`+ did + `');">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                    </td>`;
                    html += `</tr>`;
                }
            });
            if($("#" + did).prop('type') == 'select-one')
                $("#" + did).html(html);
            else
                $("#" + did + " tbody").html(html);
        });
    },
    listid: function(id, did) {
        console.log(did);
        heads = '';
        $("#" + did + " .card-body .input").each(function() {
            hid = this.id.split("_")[1];
            heads += hid + ",";
        });
        heads = heads.slice(0, -1);

        callrest("organization.php", 'id=' + id + '&heads=[' + heads + ']', 'vgrp', 'GET', false, function(response) {
            $(response.heads).each(function(h, head) {
                templet.set_input_value(did, head);
            });         
            $("#"+did+ " #ip_3 .form-control").val(response.code);
            $("#"+did+ " #ip_4 .form-control").val(response.name);
            $("#"+did+ " #ip_30 .form-control").val(response.parent);
        });
    },
    add: function(did) {
        tmp = {};
        tmp['id'] = $("#" + did).attr('oid');
        tmp['parent'] = $("#" + did).attr('parent');

        form_data = templet.get_form_data(did,tmp);
        if(form_data){
            tmp = form_data.tmp;
            heads = form_data.heads;
            files = form_data.files;

            tmp = JSON.stringify(tmp);
            heads = JSON.stringify(heads);

            callrest("organization.php", 'new=' + tmp + "&heads=" + heads, 'vgrp', 'POST', false, function(response) {
                templet.upload(files);
                tid = parseInt($('#'+did+' #tabs .active').attr('id').split('-')[1]) + 1;
                if($('#'+did+' #tabs #t-'+tid).html() != undefined) $('#'+did+' #tabs #t-'+tid).trigger('click');
                else{
                organization.list($("#" + did).attr('parent'), 'pnl-table');
                $("#add_form").hide();
                }
                // organization.list($("#" + did).attr('parent'),'pnl-table');
            });
        }else{
            Swal.fire("Submission Failed !", "Please Varify Form & try Again!","error");
        }
    },
    delete: function(id, did) {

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
                    callrest("organization.php", 'delete=' + id, 'vgrp', 'POST', false, function(response) {
                        organization.list($("#" + did).attr('parent'), did);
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