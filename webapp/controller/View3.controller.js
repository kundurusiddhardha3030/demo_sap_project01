sap.ui.define(
    ["ats/mm/product/controller/BaseController",
        "sap/m/MessageBox",
       "sap/m/MessageToast",
       "sap/ui/core/routing/History" 
    ],
    function(BaseController, MessageBox, MessageToast, History){
        return BaseController.extend("ats.mm.product.controller.View3",{
            onInit: function(){
                this.oRouter = this.getOwnerComponent().getRouter();
                //we have to explicitly pass the object of the controller class
                this.oRouter.getRoute("superman").attachMatched(this.herculis, this)
            }, 
            //in the herculis function we cannot access "this" pointer as the object of the controller
            //to get the object of controller in this pointer, we need to pass it explicitly
            herculis: function(oEvent){
                //here we can get the view2 object
                var oView3 = this.getView();
                //prepare the path using the index
                var sIndex = oEvent.getParameter("arguments").supplierId;
                var sPath = "/supplier/" + sIndex;
                oView3.bindElement(sPath);
                //debugger;
            },
            onBack: function(){
                var oHistory = History.getInstance();
                var sPreviousHash = oHistory.getPreviousHash();

                if (sPreviousHash !== undefined){
                    window.history.go(-1);
                } else {
                    var oRouter = this.getOwnerComponent.getRouter();
                    oRouter.navTo("", {}, true);
                }
            }
            // onBack: function (){
            //     //TODO: implement navigation back to view1
            //      //calling mother
            //     var oAppCon = this.getView().getParent();
            //     //navigate to view2
            //     oAppCon.to("idView1");
            // }
           

        });

    }

);