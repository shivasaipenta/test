sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, JSONModel, MessageToast,Filter,FilterOperator) => {
    "use strict";

    return Controller.extend("sapui5pro.controller.Home", {
        onInit() {

            var aData = {
                products: [
                    { "id": "001", "productName": "Laptop", "price": 1000 },
                    { "id": "002", "productName": "Phone", "price": 500 },
                    { "id": "003", "productName": "Tablet", "price": 750 }]
            }

            var oModel = new JSONModel(aData);
            this.getView().setModel(oModel);

        },

        onItemPress: function (oEvent) {
            var oItem = oEvent.getSource();
            var oContext = oItem.getBindingContext();
            var oData = oContext.getObject();

            this.getOwnerComponent().getRouter().navTo("Detail", {
                id: oData.id
            });
        },

        onSearch:function(oEvent){
            var sQuery = oEvent.getParameter("query");

            var oFilter = new Filter("productName", FilterOperator.Contains, sQuery);

            var oList = this.byId("productList");
            var oBinding = oList.getBinding("items");

            oBinding.filter([oFilter]);
            
        }

        // onButtonPress:function() {
        //     var oCount = this.getView().getModel().getProperty("/clickCount");

        //     oCount+=1;

        //     this.getView().getModel().setProperty("/clickCount", oCount);
        //     this.byId("countText").setText("You clicked "+oCount+" times");

        // },

        // onResetPress:function(){
        //     this.getView().getModel().setProperty("/clickCount", 0);
        //     this.byId("countText").setText("You clicked 0 times");
        //     MessageToast.show("Counter Reset!");
        // }

    });
});