sap.ui.define(
    ["ats/mm/product/controller/BaseController",
        "sap/m/MessageBox",
       "sap/m/MessageToast",
       "sap/ui/core/Fragment",
       "sap/ui/model/FilterOperator",
       "sap/ui/model/Filter"
    ],
    function(BaseController, MessageBox, MessageToast, Fragment, FilterOperator, Filter){
        return BaseController.extend("ats.mm.product.controller.View2",{
            onInit: function(){
                this.oRouter = this.getOwnerComponent().getRouter();
                //we have to explicitly pass the object of the controller class
                this.oRouter.getRoute("spiderman").attachMatched(this.herculis, this)
            }, 
            //in the herculis function we cannot access "this" pointer as the object of the controller
            //to get the object of controller in this pointer, we need to pass it explicitly
            herculis: function(oEvent){
                //here we can get the view2 object
                var oView2 = this.getView();
                //prepare the path using the index
                var sIndex = oEvent.getParameter("arguments").fruitId;
                var sPath = "/" + sIndex;
                oView2.bindElement(sPath, {
                    expand: "To_Supplier"
                });

                var oImage = this.getView().byId("idProdImage");
                var prodId = sIndex.split("'")[1];
                oImage.setSrc("/sap/opu/odata/sap/ZAUG_ANUBHAV_SRV/ProductImgSet('" + prodId + "')/$value")
                //debugger;
            },
            oField: null,
            oSupplierPopup: null,
            oCityPopup: null,
            onFilter: function(){
                //if the fragment object is not there, then create it
                //else just open it
                if(!this.oSupplierPopup){
                    //load is a promise
                    //Option 2: create a local variable where you hold the controller object
                    var that = this;
                    Fragment.load({
                        id: 'supplier',
                        name: 'ats.mm.product.fragments.popup',
                        type: 'XML',
                        controller: this
                    })
                    //handle once the promise is fulfilled
                    .then(
                        //promise function
                        function(oFragment){
                            debugger;
                            //here we will not have access to controller object via this
                            //to get the this variable as our controller object, we have to pass it
                            //we can access any local variable inside the event handler
                            that.oSupplierPopup = oFragment;
                            //set multi select only for supplier
                            that.oSupplierPopup.setMultiSelect(true);
                            //change the titls
                            that.oSupplierPopup.setTitle("Choose Supplier(s)");
                            //Now we are going to bind the items aggregation of our popup
                            that.oSupplierPopup.bindAggregation("items",{
                                path: '/supplier',
                                template: new sap.m.StandardListItem({
                                    description: "{city}",
                                    title:'{name}',
                                    icon: 'sap-icon://supplier'
                                })
                            });
                            //allow the access of model(liver,heart) to fragment(parasite) through view(immune system)
                            that.getView().addDependent(that.oSupplierPopup);
                            that.oSupplierPopup.open();
                        }
                        //Option 1: .bind(this)
                        //in bind(this) we are explicitly passing the controller object to the promise function
                        //so inside the promise function 'this' pointer can access our controller object
                    );
                }else {
                    this.oSupplierPopup.open();
                }
                
                //MessageBox.confirm("This functionality is under cunstruction");
            },
            onF4Help: function(oEvent){
                //Take the object of the field on which F4 was pressed
                this.oField = oEvent.getSource();
                //MessageBox.confirm("This functionality is under cunstruction");
                //if the fragment object is not there, then create it
                //else just open it
                if(!this.oCityPopup){
                    //load is a promise
                    //Option 2: create a local variable where you hold the controller object
                    var that = this;
                    Fragment.load({
                        id: 'cities',
                        name: 'ats.mm.product.fragments.popup',
                        type: 'XML',
                        controller: this
                    })
                    //handle once the promise is fulfilled
                    .then(
                        //promise function
                        function(oFragment){
                            debugger;
                            //here we will not have access to controller object via this
                            //to get the this variable as our controller object, we have to pass it
                            //we can access any local variable inside the event handler
                            that.oCityPopup = oFragment;
                            //change the titls
                            that.oCityPopup.setTitle("Choose City(s)");
                            //Now we are going to bind the items aggregation of our popup
                            that.oCityPopup.bindAggregation("items",{
                                path: '/cities',
                                template: new sap.m.StandardListItem({
                                    description: "{famousFor}",
                                    title:'{name}',
                                    icon: 'sap-icon://home'
                                })
                            });
                            //allow the access of model(liver,heart) to fragment(parasite) through view(immune system)
                            that.getView().addDependent(that.oCityPopup);
                            that.oCityPopup.open();
                        }
                        //Option 1: .bind(this)
                        //in bind(this) we are explicitly passing the controller object to the promise function
                        //so inside the promise function 'this' pointer can access our controller object
                    );
                }else {
                    this.oCityPopup.open();
                }
            },
            onPopupSelect: function(oEvent){
                //get the id of the object
                var sId = oEvent.getSource().getId();
                if (sId.indexOf("cities")!= -1){
                    //step1: get the selected item
                    var oSelectedItem = oEvent.getParameter("selectedItem");
                    //step2: get the title value from the standard list item
                    var sTitle= oSelectedItem.getTitle();
                    //step2: set the value to the field inside the tabel
                    this.oField.setValue(sTitle);
                }else{
                    //step1: get all the selected supplier objects
                    var aSuppliers = oEvent.getParameter("selectedItems");
                    var aFilters = [];
                    //step2: loop over each and create a filter
                    aSuppliers.forEach(function(item){
                        var sTitle = item.getTitle();
                        var oFilter = new Filter("name", FilterOperator.EQ, sTitle);
                        aFilters.push(oFilter);
                    });
                    //step3: make the filter as OR filter
                    var oMainFilter = new Filter({
                        filters: aFilters,
                        and: false
                    });
                    //Get the supplier table object
                    var oTable = this.getView().byId("idSupplierTab");
                    //Inject the filter to table items
                    oTable.getBinding("items").filter(oMainFilter);
                }
            },
            //code for fragment event is written who is inviring the fragment
            //we embed the fragment in v2, hence the code is written in v2 ka controller
            onTry: function(){
                MessageBox.confirm("aa gaya");
            },
            onSelectSupplier: function(oEvent){
                //step1: get the object of the listitem on which user clicked
                var oListItem= oEvent.getParameter("listItem");
                //step2: get teh path of the elemant
                var sPath = oListItem.getBindingContextPath();
                console.log(sPath);
                //extract the index from path e.g. inp= /fruits/3 => ["fruits", "3"] ==>3
                var sIndex = sPath.split("/")[sPath.split("/").length - 1];
                //we use router to navigare to view3
                this.oRouter.navTo("superman",{
                    supplierId: sIndex
                });

            },
            onBack: function (){
                //TODO: implement navigation back to view1
                 //calling mother
                var oAppCon = this.getView().getParent();
                //navigate to view2
                oAppCon.to("idView1");
            },
            onSave: function(){
                MessageBox.confirm("Are you happy with anubhav trainings",{
                    title: "Happiness Survey",
                    onClose: function(sAction){
                        if (sAction === "OK"){
                            MessageToast.show("Thank you for your feedback");
                        } else{
                            MessageBox.error("We are sorry to hear that you are not happy with us. Please let us know how can we improve");
                        }
                    }

                });
            }

        });

    }

);