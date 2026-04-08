sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("sapui5pro.controller.Detail", {
        onInit() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Detail").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched:function(oEvent){
            var oArgs = oEvent.getParameter('arguments');
            var id = oArgs.id;
            var role = oArgs.role;

            this.loadData();
        },

        loadData:function(){

        },

        onNavBack:function(){
             var oHistory = sap.ui.core.routing.History.getInstance();
            var sPrevHash = oHistory.getPreviousHash();

            if (sPrevHash !== undefined) {
                window.history.go(-1);      // go back in browser
            } else {
                // No history - go to home
                this.getOwnerComponent().getRouter().navTo("Detail", {}, true);
            }
        }

    });
});