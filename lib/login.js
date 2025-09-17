login = {
    list : function(){
        
    },
    add : function(){
        
    },
    delete : function(){
        
    },
    verify : function(did){
        verify = {};           
        verify['username'] = $("#"+did+" #txt-user").val();
        verify['password'] = $("#"+did+" #txt-password").val();
        verify = JSON.stringify(verify);
        console.log(verify)
        html=``;
        callrest("login.php", 'verify='+verify, 'profile', 'POST', false,function(response){
            if(response.error){
                Swal.fire("Login Failed !", "Please Varify Login Credencials&try Again!","error");
            }else{
                Swal.fire("Login Successful !", "Welcome to Dashboard!","success");
                // login.show_profile();
                $("#"+did).hide();
                $("#pnl-application #pnl-dash").show();
            }
        });
        $("#"+did+" #txt-user").val("");
        $("#"+did+" #txt-password").val("");
    },
    show_profile: function(){
        profile = JSON.parse(localStorage.getItem(app_name + "_profile"));
        // console.log(profile);
        $("#application .profile_name").html(profile.data.name);
        $("#profile_pic").attr("src",server+'upload/71/'+profile.data.idlogin+'/7.png');
        $("#profile_pic").attr("onerror","this.onerror=null;this.src='"+server+"upload/user.svg';");

        $("#application #logo").attr("src",server+'upload/70/4/7.png');
        $("#application #logo").attr("onerror","this.onerror=null;this.src='"+server+"upload/fw12.png';");
        
        
        html = '';
        c_desig = [];
        $.each(profile.data.designations, function(i, designation){
            html += `<a title="`+designation.department_name+`" id="role-`+designation.department+`-`+designation.designation+`" class="dropdown-item" onclick="login.load_designation(`+designation.department+`, `+designation.designation+`);" data-toggle="tooltip" data-placement="left" ><i class="far fa-square mr-2"></i>`+designation.designation_name+`</a>`;
            c_desig = [designation.department,designation.designation];
        });
    
        html += `<a class="dropdown-item border-top" onclick="login.edit_profile();"><i class="la la-user mr-2"></i>Edit Profile</a>
        <a class="dropdown-item bg-danger text-white" onclick="login.logout();"><i class="la la-power-off mr-2"></i>Logout</a>`;
        $("#designations").html(html);
        
        current = localStorage.getItem(app_name+"_current");
        if(current != undefined){ login.load_designation(current.split("-")[0],current.split("-")[1]);
        }else{
            login.load_designation(c_desig[0],c_desig[1]);
        }
    },
    load_designation : function(department,designation){
        profile.data.department = department;
        profile.data.designation = designation;
        localStorage.setItem(app_name+"_current", department+"-"+designation);
        localStorage.setItem(app_name+'_profile', JSON.stringify(profile));
    
        $("#designations a").removeClass('text-primary');
        $("#designations a i").removeClass('fa-check-square').addClass('fa-square');
    
        $("#designations #role-"+department+"-"+designation).addClass('text-primary');
        $("#designations #role-"+department+"-"+designation+" i").addClass('fa-check-square');
        
        temp = $("#designations #role-"+department+"-"+designation);
        $("#pnl_profile .profile_name").html(profile.data.name+`<small class="form-text text-muted m-0" data-toggle="tooltip"     title="`+temp.attr('title')+`">`+temp.html()+`</small>`);
    
        $('[data-toggle="tooltip"]').tooltip();
        login.load_menu(designation);
    },
    load_menu : function(designation){
        callrest("login.php",'loadmenu='+designation, 'menu', 'POST', false,function(response){
            console.log(response);
            html = {};
            html[51] = "";
            html[52] = "";
            html[53] = "";
            html[54] = "";
            html[64] = "";
            menus = response.menus;
            console.log("hi its suraj");
            $.each(response.menus,function(i, main){
                html[main.position] += `<div class="col-12 offset-0">
                            <h6 onclick="menu.open_menu(`+i+`)"><i class="`+main.description+` mr-2"></i>`+main.name+`<i class="fa fa-angle-down pull-right" style="display: none;"></i></h6>
                        </div>`;
                if(main.idmenu == 1) {
                    menu.open_menu(i);
                    $("#menu").toggle();
                }
            });
            
            $("#main-menu").html(html[51]);
            $("#master-menu").html(html[53]);
            $("#report-menu").html(html[54]);
        });
            
    },
    chk_login : function(){
        profile = JSON.parse(localStorage.getItem(app_name + "_profile"));
        console.log(profile);
        
        if(profile != undefined){
            verify = {};
            verify['username'] = profile.data.username;
            verify['password'] = profile.data.password;
            verify = JSON.stringify(verify);
            html=``;
            callrest("login.php", 'verify='+verify, 'profile', 'POST', false,function(response){
                if(response.error){
                $("#login").show();
                $("#application").hide();
                }else{
                Swal.fire("Login Successful !", "Welcome to Dashboard!","success");
                login.show_profile();
                $("#login").hide();
                $("#application").show();
                }
            });  
        }else login.logout();
    },
    logout : function(){
        localStorage.clear();
        $("#pnl-application #pnl-dash").hide();
        $("#pnl-login").show();
    }
    
}
