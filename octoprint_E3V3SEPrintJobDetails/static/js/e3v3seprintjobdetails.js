$(function () {
    function E3v3seprintjobdetailsViewModel(parameters) {
        var self = this;

        // OctoPrint 2.0 fires FileSelected twice and the old Bootstrap modals were shown/hidden
        // in the same instant, leaving the modal backdrop over the whole UI. PNotify notices
        // (bundled with OctoPrint) don't block the page, so they can't get stuck.
        self.processingNotice = undefined;
        self.errorNotice = undefined;
        self.purgeNotice = undefined;

        function removeNotice(notice) {
            if (notice) {
                try { notice.remove(); } catch (e) { /* already removed */ }
            }
            return undefined;
        }

        function showPopup(message) {
            console.log("E3V3SE: processing notice:", message);
            var options = {
                title: "E3V3SE Print Job Details",
                text: message,
                text_escape: true,
                type: "info",
                icon: "fas fa-spinner fa-spin",
                hide: false,
                buttons: { closer: true, sticker: false }
            };
            if (self.processingNotice && self.processingNotice.state !== "closed") {
                self.processingNotice.update(options);
                self.processingNotice.open();
            } else {
                self.processingNotice = new PNotify(options);
            }
        }

        function closePopup() {
            self.processingNotice = removeNotice(self.processingNotice);
        }

        function showErrorPopup(message) {
            console.log("E3V3SE: error notice:", message);
            closePopup();
            self.errorNotice = removeNotice(self.errorNotice);
            self.errorNotice = new PNotify({
                title: "E3V3SE: Error Occurred",
                text: message,
                text_escape: true,
                type: "error",
                hide: false,
                buttons: { closer: true, sticker: false }
            });
        }

        function closeErrorPopup() {
            self.errorNotice = removeNotice(self.errorNotice);
        }

        // Notice to Purge Filament while paused
        function purgePopup(message) {
            console.log("E3V3SE: purge notice:", message);
            self.purgeNotice = removeNotice(self.purgeNotice);
            self.purgeNotice = new PNotify({
                title: "E3V3SE: Printer paused",
                text: message,
                text_escape: true,
                type: "notice",
                hide: false,
                confirm: {
                    confirm: true,
                    buttons: [
                        {
                            text: "Purge Filament",
                            addClass: "btn btn-primary",
                            click: function () {
                                console.log("Purge Filament clicked");
                                self.purge_filament();
                            }
                        },
                        {
                            text: "Dismiss",
                            click: function (notice) {
                                notice.remove();
                            }
                        }
                    ]
                },
                buttons: { closer: false, sticker: false },
                history: { history: false }
            });
        }

        function closePurgePopup() {
            self.purgeNotice = removeNotice(self.purgeNotice);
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
