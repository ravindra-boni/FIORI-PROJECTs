sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.fiori.project2.controller.Main", {
        onInit:function() {


            //   var oTempObject = {
            //      "name": "Henry",
            //       "age": "22",
            //    "salary": "50000 "
            //  }
            //  var oModel = new JSONModel(oTempObject)
            //  this.getView().setModel(oModel, "twoWayModel");

            var oTableData = {
                productDetails: [
                    {
                        "prodNo": "12345",
                        "prodQty": "50",

                        "prodId": "1k"

                    },
                    {
                        "prodNo": "15474",
                        "prodQty": "57",
                        "prodId": "4h"
                    },
                    {
                        "prodNo": "164747",
                        "prodQty": "63",

                        "prodId": "3j"
                    }
                ]
            }

            var oTableModel = new JSONModel(oTableData)
            this.getView().setModel(oTableModel, "oProductModel");

        }
    });
});