template_form={};
inp_table = {};
templet = {
    list: function(did){
    
        $("#add_template_form").hide();
        if($("#"+did).prop('type') != 'select-one'){
            $("#menu_title #btn-add").attr("onclick", "frm_templet.new(0)");
            $("#"+did+" table thead tr").html(`<th class="sm"></th>`);
            $("#"+did+" table thead tr").append(`<th>Code</th>`);
            $("#"+did+" table thead tr").append(`<th>Name</th>`);
            $("#"+did+" table thead tr").append(`<th>Category</th>`);
            $("#"+did+" table thead tr").append(`<th>Description</th>`);
            $("#"+did+" table thead tr").append(`<th></th>`);
             html=``;
        }else{
             html=`<option value='0' selected >Select None</option>`;
        }
        callrest("templet.php",'','vgrp', 'GET', false, function(response){
            $.each(response, function(i,templet){
                if($("#"+did).prop('type') == 'select-one'){
                     html += `<option value="`+templet.idtemplet+`">`+templet.name+`</option>`;
                }else{ 
                    html += `<tr>`;
                    html += `<td><input type="checkbox" /></td>`;
                    html += `<td>`+templet.code+`</td>`;
                    html += `<td>`+templet.name+`</td>`;
                    html += `<td>`+templet.category_name+`</td>`;
                    html += `<td>`+templet.description+`</td>`;
                    html += `<td>
        <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="frm_templet.new(`+templet.idtemplet+`);"><i class="fa fa-pencil"></i></button><button class="btn btn-light text-danger" type="button" onclick="templet.delete(`+templet.idtemplet+`,'`+did+`');"><i class="fas fa-trash-alt"></i></button></div>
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
    
         callrest("templet.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            $("#"+did+" #txt-code").val(response.code);
            $("#"+did+" #txt-name").val(response.name);
            $("#"+did+" #lst-grp").val(response.category);
            $("#"+did+" #txt-desc").val(response.description);
            
            template_form = templet.buildTree(response.heads);
            html=`<option value='0' selected >Select None</option>`;
            $.each(template_form, function(i,parrent){
                name = templet.get_head_name(parrent);
                html += `<option value="`+parrent.id_templet_has_head+`">`+parrent.seq+` `+name+`</option>`;
                
                $.each(parrent.children, function(i,parrent2){
                    name2 = templet.get_head_name(parrent2);
                    html += `<option class="pl-5"  value="`+parrent2.id_templet_has_head+`">`+parrent2.seq+` `+name2+`</option>`;
                    $.each(parrent2.children, function(i,parrent3){
                        if(parrent3.input_category ==  22) {
                            name3 = templet.get_head_name(parrent3);
                            html += `<option class="pl-5"  value="`+parrent3.id_templet_has_head+`">`+parrent3.seq+` `+name3+`</option>`;
                        }
                    });
                });
            });
            
            $("#add_template_form #template_head #lst-parrent").html(html);
         });
        
    },
    add : function(did){
        tmp = {};
        tmp['id'] = $("#"+did).attr('tid');
        tmp['code'] = $("#"+did+" #frm #txt-code").val();
        tmp['name'] = $("#"+did+" #frm #txt-name").val();
        tmp['category'] = $("#"+did+" #frm #lst-grp").val();
        tmp['description'] = $("#"+did+" #frm #txt-desc").val();
        tmp['json'] = {};
        tmp['json']['color'] = "#fff";
        tmp['json']['icon'] = "";
        tmp['json'] = JSON.stringify(tmp['json']);
        tmp = JSON.stringify(tmp);        
        callrest("templet.php", 'new='+tmp, 'vgrp', 'POST', false, function(response){
            $("#"+did).attr('tid',response.id);
            $("#"+did+" #template").show();
            $("#"+did+" #frm").hide();
            $("#"+did+" #template_head").hide();
        });
    },
    generate : function(id,did){
    
        callrest("templet.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            template_form = templet.buildTree(response.heads);
        
        
            edit_html = `<div class="pull-end"><i class="fas fa-edit ms-1" onclick="frm_templet.add_head({{id}});" style="cursor:pointer" ></i> <i class="fas fa-trash-alt text-danger" style="cursor:pointer" onclick="templet.delete_head({{id}});"></i></div> `;
            
            if($("#add_template_form").is(":hidden")) edit_html=``;
            
            tab_html = ``;
            tab_body = ``;
            custom_form = {};
            $.each(template_form, function (i, head){
                name = templet.get_head_name(head);
                edit = edit_html.replaceAll("{{id}}",head.id_templet_has_head);
                tab_html += `<button class="btn btn-light btn-sm mx-2" id="t-`+i+`" thid="`+head.id_templet_has_head+`" type="button" onclick="templet.open_tab(`+i+`,'`+did+`');">`+name+` `+edit+`</button>`;
                tab_body += `<div class="row tab-form" id="tf-`+i+`">`;
                $.each(head.children, function (j, head1){
                    tab_body += `<div class="`+head1.class+` p-0" thid="`+head.id_templet_has_head+`"> `;
                    $.each(head1.children, function (k, head2){
                        tab_body += templet.input_html(k,head2);
                        if(head2.input_category == "17" ) custom_form[head2.head_idhead] = head2.head_idhead;
                    });
                    edit = edit_html.replaceAll("{{id}}",head1.id_templet_has_head);
                    tab_body += edit+`</div>`;
                });
                tab_body += `</div>`;
                
            });
            $("#"+did+" #tabs > div").html(tab_html);
            $("#"+did+" .card-body").html(tab_body);
            
            $('#'+did+' .select2').select2({ width:'100%' });

            $.each(custom_form,function(i,custom){
               frm_templet.load(custom);
            });
        });

        
    },
    open_tab : function(i,did){
        $('#'+did+' .card-body .tab-form').hide();
        $('#tf-'+i+'').show();
        $('#'+did+' #tabs .btn').removeClass('active');
        $('#'+did+' #tabs #t-'+i).addClass('active');

    },
    buildTree: function(heads) {
        var tree = [];
        var mappedArr = {};
        var arrElem;
        var mappedElem;

         // First map the nodes of the tree
        $.each(heads, function (i, elem) {
            mappedArr[elem.id_templet_has_head] = $.extend(true, {}, elem);
            mappedArr[elem.id_templet_has_head]['children'] = [];
        });

        // Build the tree
        $.each(heads, function (i, elem) {
            arrElem = mappedArr[elem.id_templet_has_head];
            if (elem.parent) {
                mappedElem = mappedArr[elem.parent];
                if (mappedElem) {
                    mappedElem['children'].push(arrElem);
                }
            } else {
                tree.push(arrElem);
            }
    });

    return tree;
    },
    get_template_heads : function(id,did){
        callrest("templet.php", 'id='+id, 'vgrp', 'GET', false, function(response){
            template_form = templet.buildTree(response.heads);
            filter_html = '';
            $.each(template_form, function (i, head){
            
                $.each(head.children, function (j, head1){
                    $.each(head1.children, function (k, head2){
                    
                        heads_master[head2.head_idhead] = {};
                        heads_master[head2.head_idhead]['name'] = templet.get_head_name(head2);
                        heads_master[head2.head_idhead]['id'] = head2.head_idhead;
                        heads_master[head2.head_idhead]['type'] = head2.input_category;
                        if(head2.input_category == "25") heads_master[head2.head_idhead]['list'] = head2.ledger_list;
                        if(head2.input_category == "23") heads_master[head2.head_idhead]['list'] = head2.organization_list;
                        if(head2.input_category == "12") heads_master[head2.head_idhead]['list'] = head2.option_list;
                        checked = "";
                        if(head2.templet_has_head_json.default) checked = "checked";
                        filter_html += '<div class="col-6"><input id="f-'+head2.head_idhead+'" class="pull-left mt-1 input" type="checkbox" '+checked+' /><span>'+templet.get_head_name(head2)+'</span></div>'; 
                    });
                });
            });
            $("#"+did).html(filter_html);
        });
        
    },
    show_table_report : function(){
        switch($("#menu_title").attr('type')){
            case "71" :
                frm_ledger.open($("#menu_title").attr('parent'),'Home');
            break;
            
            case "70" :
                frm_organization.open($("#menu_title").attr('parent'),'Home');
            break;
                    
            default :
            
        };
    },
    get_head_name : function(head){
        name = head.head_name;
        if(head.templet_has_head_json.display_name) name = head.templet_has_head_json.display_name;

    return name;
    },
    input_html : function(i,head){
    
        name = templet.get_head_name(head);
        title = name ;
        required = "";
        readonly = "";
        description = "";
        txt_upload = "";

        if(head.templet_has_head_json){ 
            if(head.templet_has_head_json.readonly){
                readonly = 'readonly="readonly"';
            }
            if(head.templet_has_head_json.containd_desc){
                description = '<textarea placeholder="More About '+name+'" class="txt-desc form-sub-control"></textarea>';
            }
            if(head.templet_has_head_json.contain_upload){
                txt_upload = '<input class="txt-upload" type="file" accept="'+head.templet_has_head_json.upload_restriction+'"/><button class="btn btn-warning btn-sm pull-right slide-up" type="button" onclick="templet.view_file(`'+head.head_idhead+'.'+head.templet_has_head_json.upload_restriction.split("/")[1]+'`)"><i class="far fa-eye"></i></button>';
            }
            if(head.templet_has_head_json.required){
                title = "<span class='text-danger'>"+name+" *</span>";
                required = "required";
            }
             
        }
        edit = edit_html.replaceAll("{{id}}",head.id_templet_has_head);

        html = `<div class="row input `+required+`" id="ip_`+head.head_idhead+`" ipt=`+head.input_category+`>
        <div thid="`+head.id_templet_has_head+`" class="col-12"><label class="m-0">`+title+`</label>` +edit; 
        switch(head.input_category){
            case "11" :
                html += `<input `+readonly+` class="form-control " type="text" placeholder="Enter `+name+`" />`; 
            break;
            
            case "17" :
                html += `<div class='row'>`+$("#custom_code #cst-"+head.head_idhead).html()+`</div>`;
            break;
                
            case "13" :
                html += `<input `+readonly+` class="form-control" type="date" />`; 
            break;
            
            case "22" :
                inp_table[head.head_idhead] = {};
                html += `<div class="table-responsive rounded-lg mb-2">
                <table class="table m-0">
                    <thead>
                        <tr class="bg-secondary text-light">`;
                            $.each(head.children, function (k, hea){
                                html += `<th class="px-1">`+hea.head_name+`</th>`;
                                inp_table[head.head_idhead][k] = hea.head_idhead;
                                
                            });
                            html +=`
                            <th></th>
                        </tr>
                    </thead>
                <tbody>
                    <tr></tr>
                    <tr></tr>
                </tbody>
                <tfoot class="bg-secondary text-light rounded-bottom" trid="0">
                    <tr>`;
                    $.each(head.children, function (k, head){
                        html += `<td class="px-1">`+templet.input_html(k,head)+`</td>`;
                    });
                    html += `<td>
                        <div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="templet.table_add(`+head.head_idhead+`,'add_form #template');"><i class="fa fa-save"></i></div>
                    </td>`;
                     html+= `</tr>
                </tfoot>
                </table>
            </div>`; 
            break;

            case "14" :
                html += `<input  `+readonly+`  class="form-control" type="datetime-local" />`; 
            break;

            case "135" :
                html += `<input  `+readonly+`  class="form-control" type="number" />`; 
            break;
                
            case "12" :
                html += `<select  `+readonly+`  class="form-control  `+head.class+`">`; 
                html += `<option value="0" >Select None</option>`;
                $.each(head.option_list, function (j, list){
                    html += `<option value="`+list.idoption+`" >`+list.name+`</option>`;
                });
                html += `</select>`; 
            break;

            case "21":
                html += `<div class="`+head.class+`">`;
                html += `<button  `+readonly+`  class="btn btn-light btn-sm  text-primary pull-right ml-2" type="button" onclick="quill.edit(`+head.head_idhead+`,'`+name+`')">Edit</button>`;
                html += `<div class="html"></div></div>`;
            break;
            
            case "23" :
                html += `<select `+readonly+` class="form-control select2 `+head.class+`">`; 
                html += `<option value="0" >Select None</option>`;
                $.each(head.org_list, function (j, list){
                    html += `<option value="`+list.idorganization+`" >`+list.name+`</option>`;
                });
                html += `</select>`; 
            break;
                
            case "24" :
                html += `<div class="`+head.class+`"><img width="100" class="mb-2" onclick="templet.choose_img(`+head.head_idhead+`)" src="bg-sh5ape.png" onerror="this.onerror=null;this.src='`+server+`/upload/upload.svg';"  />`;
                html += `<input `+readonly+` onChange="templet.get_img('ip_`+head.head_idhead+`')" class="hide form-control" type="file" accept="image/*"/></div>`; 
            break;

            case "27" :
                html += `<div class="`+head.class+`"><img width="50" class="mb-2" onclick="templet.choose_img(`+head.head_idhead+`)" src="bg-sh5ape.png" onerror="this.onerror=null;this.src='`+server+`/upload/pdf.svg';"  />`;
                html += `<input `+readonly+`  class="hide form-control" type="file" accept="application/pdf"/></div>`; 
            break;
                
            case "25" :
                html += `<select `+readonly+`  class="form-control select2`+head.class+`">`; 
                html += `<option value="0" >Select None</option>`;
                $.each(head.ledger_list, function (j, list){
                    html += `<option value="`+list.idledger+`" >`+list.name+`</option>`;
                });
                html += `</select>`; 
            break;
                
            case "26" :
                html += `<textarea `+readonly+` class="w-100 form-control"></textarea>`; 
            break;
                
            default : 
                html += `<div>`+head.head_name+`</div>`;
        }
        html += `</div><div class="col-12 pb-2"><small class="text-danger req"> This Field Is Required </small>`+description+txt_upload+`</div>`;
        html += `</div>`;
        return html;
    },
    view_file : function(file){
    
        window.open(server+'/upload/'+$("#add_form #template").attr('type')+"/"+templet.get_ptype_id()+"/"+file+'?'+moment().format('ymdhms'));
    },
    choose_img : function(did){
        $("#ip_"+did+" input").trigger('click');
    },
    get_img : function(did){
    
        var input = $("#"+did + " input[type='file']");
        var url = input.val();
        var ext = url.substring(url.lastIndexOf('.') + 1).toLowerCase();
        if (input[0].files && input[0].files[0] && (ext == "gif" || ext == "png"   || ext == "jpeg" || ext == "jpg" || ext == "svg")) {
            var reader = new FileReader();
            reader.onload = function (e) {
                $('#' + did + ' img').attr('src', e.target.result);
                return e.target.result;
             };
            reader.readAsDataURL(input[0].files[0]);
            
        }else{
            $('#' + did + ' img').attr('src', server + '/img/profile.svg');
        }
    },
    table_add : function(head,did){
        tmp = {};
        tmp['id'] = templet.get_ptype_id();
        tmp['head'] = head;
        tmp['ans_id'] = $('#ip_'+head+' tfoot').attr('trid');
        tmp['ans'] = {};
        $('#ip_'+head+' tfoot tr td .row').each(function() {
            selectedName = $('#'+this.id+' .form-control option:selected').text();
            tmp['ans'][this.id.split('_')[1]] = $("#"+this.id+" .form-control").val();
            if(selectedName) tmp['ans'][this.id.split('_')[1]] += "_"+selectedName ;
        });
        tmp['ans'] = JSON.stringify(tmp['ans']);  
        tmp = JSON.stringify(tmp); 

        piller = templet.get_piller_name();
        piller +=".php";
        console.log(piller);
        callrest(piller, 'table='+tmp, 'vgrp', 'POST', false, function(response){
            $('#ip_'+head+' tfoot').attr('trid',0);
            ledger.listid(templet.get_ptype_id(),did);
        });

    },
    table_edit : function(id,head){
        console.log(id,head);
        $('#ip_'+head+' tfoot').attr('trid',id);
        $('#ip_'+head+' tfoot tr td .row').each(function() {
            console.log(this.id);
            ans = $("#trid_"+id+" ."+this.id.split("_")[1]).attr("val");
            console.log(ans);
            $("#"+this.id+" .form-control").val(ans);
        });
    },
    table_delete : function(id,did){
        console.log(id,did);
        callrest("ledger.php", 'delete_table='+id, 'vgrp', 'POST', false, function(response){
            ledger.listid(templet.get_ptype_id(), did);
        });
    },
    upload : function(files){
        ptype = $("#add_form #template").attr('type');
        id = templet.get_ptype_id();
        $.each( files, function( key, file ) {
            if($("#"+file + " .txt-upload").attr('type') == 'file'){
                if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'pdf';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'gif';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'jpg';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'svg';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'excel';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'doc';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'MP3';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'xls';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'zip';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'jpeg';
                else if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'webp';
                else ext = 'png'; 
                file = $("#"+file + " input[type='file']")[0].files[0];
            }
            else if($("#"+file + " .form-control").attr('type') == 'file'){
                if($("#"+file + " input[type='file']").attr('accept') == 'application/pdf') ext = 'pdf';
                else ext = 'png'; 
                file = $("#"+file + " input[type='file']")[0].files[0];
            }else{
                var htmlContent = $("#"+file+" .html").html();
                file = new Blob([htmlContent], { type: "text/html" });
                ext = 'html';
            }
            file_upload(id,key,ptype,file,ext);
        });
    },
    get_ptype_id : function(){
        ptype = $("#add_form #template").attr('type');
        if(ptype){
            if(ptype == "70" ) id = $("#add_form #template").attr('oid');
            if(ptype == "71" ) id = $("#add_form #template").attr('lid');
            if(ptype == "72" ) id = $("#add_form #template").attr('vid');
            if(ptype == "73" ) id = $("#add_form #template").attr('oid');
            if(ptype == "101" ) id = $("#add_form #template").attr('mid');
            if(ptype == "102" ) id = $("#add_form #template").attr('hid');
            return id;
        }
    },
    get_piller_name : function(){
        ptype = $("#add_form #template").attr('type');
        if(ptype == "70" ) piller = "organization";
        if(ptype == "71" ) piller = "ledger";
        if(ptype == "72" ) piller = "voucher";
        return piller;
    },
    get_form_data : function(did,tmp){
        heads = {};
        files = {};
        error = false;
        tmp['description'] = "";

        $("#"+did+" .card-body .tab-form").each(function() {
            if(!$(this).is(":hidden")){
                prt = this.id;
                $("#"+did+" .card-body #"+this.id+" .input").each(function() {
                    hid = this.id.split("_")[1];
                    htype = $("#"+did+" .card-body #"+prt+" #"+this.id).attr('ipt');
                    
                    val = $("#"+did+" .card-body #"+prt+" #"+this.id+" .form-control").val();
                    if(val == "" && $(this).hasClass('required')) {
                        error = true;
                        $("#"+did+" .card-body #"+prt+" #"+this.id+" .req").show();
                    }else{
                        $("#"+did+" .card-body #"+prt+" #"+this.id+" .req").hide();
                    }
                
                    if($("#"+did+" .card-body #"+prt+" #"+this.id+" .txt-upload").val()){
                        files[hid] = did+" .card-body #"+prt+" #"+this.id;
                    }
                    if(val != '' && val != undefined){
                       if(htype == "24" || htype == "27") {
                           files[hid] = did+" .card-body #"+prt+" #"+this.id;
                       }else {
                        heads[hid] = {}
                        heads[hid]['head'] = hid;
                        heads[hid]['type'] = htype;
                        heads[hid]['val'] = val;
                        desc =  $("#"+did+" .card-body #"+prt+" #"+this.id+" .txt-desc").val();
                        if(desc) heads[hid]['description'] =  desc;
                        if(hid == 3) tmp['code'] = heads[hid]['val'];
                        if(hid == 4) tmp['name'] = heads[hid]['val'];
                        if(hid == 47 || hid == 72) tmp['description'] += " "+heads[hid]['val'];
                        if(hid == 24) tmp['date'] = quick.date_iptostring(heads[hid]['val']);
                        if(hid == 31) tmp['by'] = heads[hid]['val'];
                        if(hid == 32) tmp['to'] = heads[hid]['val'];
                        if(hid == 33) tmp['amount'] = heads[hid]['val'];
                        if(hid == 34) tmp['description'] = heads[hid]['val'];
                        if(hid == 35) tmp['category'] = heads[hid]['val'];
                        if(hid == 36) tmp['status'] = heads[hid]['val'];
                       }
                   }
                   if(htype == "21") files[hid] = did+" .card-body #"+prt+" #"+this.id;
                });
            }
       });

       tmp['description'] += " "+tmp['code']+" "+tmp['name'];
       form_data = {};
       form_data['tmp'] = tmp;
       form_data['heads'] = heads;
       form_data['files'] = files;
       if(error) return false;
       else return form_data;
    },
    add_head : function(did){
        template = {};
    
        template['id']=$("#add_template_form").attr('tid');
        template = JSON.stringify(template);
        
        tmp = {};
        tmp[0] = {};
        tmp[0]['id'] = $("#template_head").attr('thid');
        tmp[0]['head_idhead'] = $("#"+did+" #lst-head").val();
        tmp[0]['class'] = $("#"+did+" #txt-class").val();
        if($("#"+did+" #lst-parrent").val() != 0) tmp[0]['parent'] = $("#"+did+" #lst-parrent").val();
        tmp[0]['seq'] = $("#"+did+" #txt-seq").val();
        tmp[0]['json'] = {};
        if($("#"+did+" #txt-display-name").val() != '') tmp[0]['json']['display_name'] = $("#"+did+" #txt-display-name").val();
        if($("#"+did+" #txt-additional_grps").val() != '')
            tmp[0]['json']['additional_grps'] = $("#"+did+" #txt-additional_grps").val();
        tmp[0]['json']['required'] = $("#"+did+" #chk-required").is(":checked") ? 1 : 0;
        tmp[0]['json']['readonly'] = $("#"+did+" #chk-readonly").is(":checked") ? 1 : 0;
        tmp[0]['json']['containd_desc'] = $("#"+did+" #chk-cd").is(":checked") ? 1 : 0;
        tmp[0]['json']['contain_upload'] = $("#"+did+" #chk-cu").is(":checked") ? 1 : 0;
        tmp[0]['json']['default'] = $("#"+did+" #chk-default").is(":checked") ? 1 : 0;
        tmp[0]['json']['upload_restriction'] = $("#"+did+" #txt-ur").val();
        tmp[0]['json']['allow_add'] = $("#"+did+" #chk-add").is(":checked") ? 1 : 0;
        tmp[0]['json']['template'] = $("#"+did+" #lst-template").val();
        tmp[0]['json'] = JSON.stringify(tmp[0]['json']);
        
        
        go = true;
        if(tmp[0]["head_idhead"] != 1 && $("#"+did+" #lst-parrent").val() == 0) go = false;
        if(tmp[0]["head_idhead"] == 1) go =true;
        tmp = JSON.stringify(tmp);
        
        if(!go)
            Swal.fire("Error !", "Parrent cannot be empty !","error"); 
        else
            callrest("templet.php",'new='+template+'&heads='+tmp, 'vgrp', 'POST', false, function(response){
        
            templet.generate($("#add_template_form").attr('tid'),'add_template_form #template');
            $("#add_template_form #template #t-0").trigger('click');
            templet.listid($("#add_template_form").attr('tid'),'add_template_form');
            $("#template_head").hide();
            });
        
    },
    delete_head : function(id){
        callrest("templet.php", 'delete_head='+id, 'vgrp', 'POST', false, function(response){
            Swal.fire("Done","Deleted Sucesfully","Sucess"); templet.generate($("#add_template_form").attr('tid'),'add_template_form #template');
        });
    },
    delete : function(id,did){
        callrest("templet.php", 'delete='+id, 'vgrp', 'POST', false, function(response){
            templet.list(0,did);
        });
    },
    set_input_value : function(did,head){
        op = {};
        op['id'] = '-';
        op['name'] = '-';
        if(head.input_category == undefined){
            html = ``;
            $.each(head, function(i,tr){
                head_idhead = tr.head_idhead;
                html +=`<tr id="trid_`+tr.id_ledger_has_head+`">`;
                $.each(inp_table[head_idhead], function(j,td){
                    val = tr.json[td];
                    valid = tr.json[td];
                    if(/_/.test(val)) {
                        valid = val.split("_")[0];
                        val = val.split("_")[1];
                    }
                    html += `<td class="`+td+`" val="`+valid+`">`+val+`</td>`;
                });
                html += `<td><div class="btn-group btn-group-sm raw_action" role="group"><button class="btn btn-light text-primary" type="button" onclick="templet.table_edit(`+tr.id_ledger_has_head+`,`+head_idhead+`);"><i class="fa fa-pencil"></i></button><button class="btn btn-light text-danger" type="button" onclick="templet.table_delete(`+tr.id_ledger_has_head+`,'add_form #template');" fdprocessedid="cr5bml"><i class="fas fa-trash-alt"></i></button></div></td>`;
                html += `</tr>`;
            }); 
            $("#" +did+" #ip_"+head_idhead+" tbody").html(html);
        }else
        switch(head.input_category){
            case 12 :
                $("#" +did+" #ip_"+head.head_idhead+" .form-control").val(head.option);
                op['id'] = head.option;
                op['name'] = head.option_name;
            break;

            case 21 :
                $("#" +did+" #ip_"+head.head_idhead+" .html").html(head.text); 
                op['id'] = head.description;
                op['name'] = head.description;
            break;

            case 23 :
                $("#"+did+" #ip_"+head.head_idhead+" .form-control").val(head.organization);
                op['id'] = head.organization;
                op['name'] = head.organization_name;
            break;
                
            case 25 :
                $("#"+did+" #ip_"+head.head_idhead+" .form-control").val(head.ledger);
                op['id'] = head.ledger;
                op['name'] = head.ledger_name;
            break;
                
            case 24 :
                $("#"+did+" #ip_"+head.head_idhead+" img").attr('src', server+'/upload/'+$("#"+did).attr('type')+"/"+templet.get_ptype_id()+"/"+head.head_idhead+'.png?'+moment().format('ymdhms'));
            break;
    
            default :
                $("#"+did+" #ip_"+head.head_idhead+" .form-control").val(head.text);
                op['id'] = head.text;
                op['name'] = head.text;
        }
        $("#" +did+" #ip_"+head.head_idhead+" .txt-desc").val(head.description);
        return op;
    }
}
    