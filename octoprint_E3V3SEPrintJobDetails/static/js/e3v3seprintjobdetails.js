$(function () {
    function E3v3seprintjobdetailsViewModel(parameters) {
        var self = this;

        function showPopup(message) {
            console.log("Attempting to show popup:", message);

            // If modal does not exist, create it
            if ($("#e3v3sejd-customPopup").length === 0) {
                $("body").append(`
                    <div id="e3v3sejd-customPopup" class="e3v3sejd modal fade" tabindex="-1" role="dialog">
                        <div class="modal-dialog modal-dialog-centered" role="document">
                            <div class="modal-content" style="border-radius: 10px; overflow: hidden;">
                                <div class="modal-header" style="background: linear-gradient(135deg, #007bff, #6610f2); color: white;">
                                    <h5 class="modal-title">
                                        <i class="fas fa-info-circle"></i> Processing Request
                                    </h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white; opacity: 0.8;">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body text-center">
                                    <p id="e3v3sejd-customPopupMessage" class="mb-3" style="font-size: 16px; font-weight: 500;"></p>
                                    <div class="spinner">
                                        <div class="double-bounce1"></div>
                                        <div class="double-bounce2"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `);

                // Add custom CSS styles
                $("head").append(`
                    <style>
                        .e3v3sejd .spinner {
                            width: 50px;
                            height: 50px;
                            position: relative;
                            margin: 0 auto;
                        }
        
                        .e3v3sejd .double-bounce1, .double-bounce2 {
                            width: 100%;
                            height: 100%;
                            border-radius: 50%;
                            background-color: #007bff;
                            opacity: 0.6;
                            position: absolute;
                            top: 0;
                            left: 0;
                            animation: e3v3sejd-bounce 2.0s infinite ease-in-out;
                        }
        
                        .e3v3sejd .double-bounce2 {
                            animation-delay: -1.0s;
                        }
        
                        @keyframes e3v3sejd-bounce {
                            0%, 100% { transform: scale(0.0); }
                            50% { transform: scale(1.0); }
                        }
                    </style>
                `);
            }

            // Set the message and show the modal
            $("#e3v3sejd-customPopupMessage").text(message);
            $("#e3v3sejd-customPopup").modal("show");
        }

        function closePopup() {
            console.log("Closing popup...");
            $("#e3v3sejd-customPopup").modal("hide");
        }

        function closeErrorPopup() {
            console.log("Closing popup...");
            $("#e3v3sejd-errorPopup").modal("hide");
        }

         function closePurgePopup() {
            console.log("Closing popup...");
            $("#e3v3sejd-purgePopup").modal("hide");
        }

        function showErrorPopup(message) {
            console.log("Attempting to show error popup:", message);

            // If modal does not exist, create it
            if ($("#e3v3sejd-errorPopup").length === 0) {
                $("body").append(`
                    <div id="e3v3sejd-errorPopup" class="e3v3sejd modal fade" tabindex="-1" role="dialog">
                        <div class="modal-dialog modal-dialog-centered" role="document">
                            <div class="modal-content" style="border-radius: 10px; overflow: hidden;">
                                <div class="modal-header" style="background: linear-gradient(135deg, #dc3545, #b30000); color: white;">
                                    <h5 class="modal-title">
                                        <i class="fas fa-exclamation-triangle"></i> Error Occurred
                                    </h5>
                                    <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white; opacity: 0.8;">
                                        <span aria-hidden="true">&times;</span>
                                    </button>
                                </div>
                                <div class="modal-body text-center">
                                    <p id="e3v3sejd-errorPopupMessage" class="mb-3" style="font-size: 16px; font-weight: 500;"></p>
                                    <div class="error-animation">
                                        <div class="circle">
                                            <div class="cross">
                                                <div class="cross-line"></div>
                                                <div class="cross-line"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `);

                // Add custom CSS styles
                $("head").append(`
                    <style>
                        .e3v3sejd .error-animation {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            width: 60px;
                            height: 60px;
                            margin: 10px auto;
                            position: relative;
                        }
        
                        .e3v3sejd .circle {
                            width: 60px;
                            height: 60px;
                            background-color: #dc3545;
                            border-radius: 50%;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            position: absolute;
                            animation: e3v3sejd-pulse 1.5s infinite;
                        }
        
                        .e3v3sejd .cross {
                            position: relative;
                            width: 40px;
                            height: 40px;
                        }
        
                        .e3v3sejd .cross-line {
                            position: absolute;
                            width: 35px;
                            height: 6px;
                            background-color: white;
                            border-radius: 5px;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -50%) rotate(45deg);
                        }
        
                        .e3v3sejd .cross-line:nth-child(2) {
                            transform: translate(-50%, -50%) rotate(-45deg);
                        }
        
                        @keyframes e3v3sejd-pulse {
                            0% { transform: scale(1); opacity: 0.7; }
                            50% { transform: scale(1.2); opacity: 0.5; }
                            100% { transform: scale(1); opacity: 0.7; }
                        }
                    </style>
                `);
            }

            // Set the message and show the modal
            $("#e3v3sejd-errorPopupMessage").text(message);
            $("#e3v3sejd-errorPopup").modal("show");
        }



        // Popup to Purge Filament while paused
        function purgePopup(message) {
            console.log("Attempting to show popup:", message);

            // If modal does not exist, create it
            if ($("#e3v3sejd-purgePopup").length === 0) {
                $("body").append(`
            <div id="e3v3sejd-purgePopup" class="e3v3sejd modal fade" tabindex="-1" role="dialog">
                <div class="modal-dialog modal-dialog-centered" role="document">
                    <div class="modal-content" style="border-radius: 10px; overflow: hidden;">
                        <div class="modal-header" style="background: linear-gradient(135deg, #007bff, #6610f2); color: white;">
                            <h5 class="modal-title">
                                <i class="fas fa-info-circle"></i> Processing Request
                            </h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white; opacity: 0.8;">
                                <span aria-hidden="true">&times;</span>
                            </button>
                        </div>
                        <div class="modal-body text-center">
                            <p id="e3v3sejd-purgePopupMessage" class="mb-3" style="font-size: 16px; font-weight: 500;"></p>
                  
                        </div>
                        <div class="modal-footer">
                            <button type="button" id="e3v3sejd-purgeFilamentBtn" class="btn btn-primary">Purge Filament</button>
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Dismiss</button>
                        </div>
                    </div>
                </div>
            </div>
        `);

                // Add custom CSS styles (solo si aún no se añadió)
                $("head").append(`
            <style>
                .e3v3sejd .spinner {
                    width: 50px;
                    height: 50px;
                    position: relative;
                    margin: 0 auto;
                }

                .e3v3sejd .double-bounce1, .double-bounce2 {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background-color: #007bff;
                    opacity: 0.6;
                    position: absolute;
                    top: 0;
                    left: 0;
                    animation: e3v3sejd-bounce 2.0s infinite ease-in-out;
                }

                .e3v3sejd .double-bounce2 {
                    animation-delay: -1.0s;
                }

                @keyframes e3v3sejd-bounce {
                    0%, 100% { transform: scale(0.0); }
                    50% { transform: scale(1.0); }
                }
            </style>
        `);

                // Bind click handler for Purge Filament
                $(document).off("click", "#e3v3sejd-purgeFilamentBtn").on("click", "#e3v3sejd-purgeFilamentBtn", function () {
                    console.log("Purge Filament clicked");
                    self.purge_filament();

                });
            }

            // Set the message and show the modal
            $("#e3v3sejd-purgePopupMessage").text(message);
            $("#e3v3sejd-purgePopup").modal("show");
        }


        // Function to purge filament
        self.purge_filament = function () {

            $.ajax({
                url: API_BASEURL + "printer/command",
                type: "POST",
                dataType: "json",
                contentType: "application/json; charset=UTF-8",
                data: JSON.stringify({ commands: ["M83", "G1 E15 F150", "M84"] })
            }).fail(function (jqXHR, textStatus, errorThrown) {
                console.error("Purge filament failed:", errorThrown);
            });

        };



        self.onDataUpdaterPluginMessage = function (plugin, data) {
            console.log(">>> Received plugin message from:", plugin, "Data:", data);
            if (plugin !== "E3V3SEPrintJobDetails") return;

            if (data.type === "popup") {
                //console.log(">>> Showing popup with message:", data.message);
                showPopup(data.message);
            } else if (data.type === "close_popup") {
                closePopup();
            } else if (data.type === "error_popup") {
                showErrorPopup(data.message);
            } else if (data.type === "close_error_popup") {
                closeErrorPopup();
            } else if (data.type === "purge_popup") {
                purgePopup(data.message);
            } else if (data.type === "close_purge_popup") {
                closePurgePopup();
            }
        };

        // Init the tooltips of the settings template once it is bound
        self.onAfterBinding = function () {
            $("#settings_plugin_E3V3SEPrintJobDetails [data-toggle='tooltip']").tooltip();
        };

        console.log("E3v3seprintjobdetailsViewModel initialized");
    }

    // Register the view model
    OCTOPRINT_VIEWMODELS.push({
        construct: E3v3seprintjobdetailsViewModel,
        dependencies: ["settingsViewModel"]
    });

    console.log("E3v3seprintjobdetailsViewModel registered");
});
