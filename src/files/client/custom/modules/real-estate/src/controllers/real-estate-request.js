/************************************************************************
* This file is part of EspoCRM.
*
* EspoCRM – Open Source CRM application.
* Copyright (C) 2014-2026 EspoCRM, Inc.
* Website: https://www.espocrm.com
*
* This program is free software: you can redistribute it and/or modify
* it under the terms of the GNU Affero General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* This program is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
* GNU Affero General Public License for more details.
*
* You should have received a copy of the GNU Affero General Public License
* along with this program. If not, see <https://www.gnu.org/licenses/>.
*
* The interactive user interfaces in modified source and object code versions
* of this program must display Appropriate Legal Notices, as required under
* Section 5 of the GNU Affero General Public License version 3.
*
* In accordance with Section 7(b) of the GNU Affero General Public License version 3,
* these Appropriate Legal Notices must retain the display of the "EspoCRM" word.
************************************************************************/

Espo.define('real-estate:controllers/real-estate-request', ['controllers/record'], function (Dep) {

    return Dep.extend({

        actionListMatching: function (options) {
            var isReturn = options.isReturn;
            if (this.getRouter().backProcessed) {
                isReturn = true;
            }

            var key = this.name + 'listMatching';

            if (!isReturn) {
                var stored = this.getStoredMainView(key);
                if (stored) {
                    this.clearStoredMainView(key);
                }
            }


            this.main('real-estate:views/real-estate-request/list-matching', {
                id: options.id
            }, null, isReturn, key);

        },

        actionSettings: function () {
            var model = this.getSettingsModel();

            model.once('sync', function () {
                model.id = '1';
                this.main('views/settings/edit', {
                    model: model,
                    label: 'Real Estate',
                    // For BC.
                    headerTemplate: 'admin/settings/headers/page',
                    recordView: 'real-estate:views/admin/real-estate-settings'
                });
            }, this);
            model.fetch();
        },

        actionMatchingConfiguration: function () {
            this.main('real-estate:views/admin/matching-configuration');
        },

        matchingConfiguration: function (options) {
            this.actionMatchingConfiguration(options);
        },

        getSettingsModel: function () {
            var model = this.getConfig().clone();
            model.defs = this.getConfig().defs;

            return model;
        },

        settings: function (options) {
            this.actionSettings(options);
        },

        listMatching: function (options) {
            this.actionListMatching(options);
        },

    });
});
