sap.ui.define(
    ["ats/mm/product/controller/BaseController",
       "sap/m/MessageBox",
       "sap/m/MessageToast",
       "sap/ui/model/Filter",
       "sap/ui/model/FilterOperator" 
    ],
    function(BaseController, MessageBox, MessageToast, Filter, FilterOperator){
        return BaseController.extend("ats.mm.product.controller.View1",{
            onInit: function() {
                //here we need router object - get it from our component.js
                this.oRouter = this.getOwnerComponent().getRouter();
            },

            onNext: function (sIndex){
                //TODO: implement navigation to view2
                //calling mother-- split app view1 ==> masterSection==> splitApp
                //var oAppCon = this.getView().getParent().getParent();
                //navigate to view2
                //oAppCon.toDetail("idView2");
                this.oRouter.navTo("spiderman",{
                    fruitId: sIndex
                });
            },
            onOrderNow: function(){
                MessageToast.show("order placed successfully");
            },
            onSearch: function(oEvent){
                //step1: here we will extract the query parameter
                var searchStr = oEvent.getParameter("query");
                //step2: construct the filter condition
                var oFilter1 = new Filter("CATEGORY", FilterOperator.Contains, searchStr);
                // var oFilter2 = new Filter("taste", FilterOperator.Contains, searchStr);
                // //step3: put condition in an array
                // var aFilter = [oFilter1, oFilter2];
                // //step: now going to tell computer to use OR operator for filter
                // var oFilter = new Filter({
                //     filters: aFilter,
                //     and: false
                // });
                //step4: get the list control object
                var oList = this.getView().byId("idList");
                //step5: inject the filter inside the binding of items to filter items
                oList.getBinding("items").filter(oFilter1);
            },
            onAdd: function(){
                this.oRouter.navTo("drstrange");
            },
            onItemPress: function(oEvent){
                //step1: get the object of the listitem on which user clicked
                var oListItem= oEvent.getParameter("listItem");
                //Extra: get the data of selected item and print
                var sText = oListItem.getTitle();
                console.log(sText);
                //step2: get teh path of the elemant
                var sPath = oListItem.getBindingContextPath();
                console.log(sPath);
                //extract the index from path e.g. inp= /fruits/3 => ["fruits", "3"] ==>3
                var sIndex = sPath.split("/")[sPath.split("/").length - 1];
                //step3: get the object of v2
                //var oView2 = this.getView().getParent().getPage("idView2");
                //we are using split app container control view1==>mastersection==>splitapp==>detailsection==>view2
                //var oView2 = this.getView().getParent().getParent().getDetailPage("idView2");
                //step4: Element binding- compare with simpleform
                //oView2.bindElement(sPath)
                //navigate to view2
                this.onNext(sIndex);
            },
            onDelete: function(oEvent){
                //step1: object of the item which needs to be deleted
                var oItemDelete = oEvent.getParameter("listItem");
                //step2: get the list object-better for id change - less maintenance
                var oList = oEvent.getSource();
                //step3: perform the delete
                oList.removeItem(oItemDelete);
            }

        });

    }
);