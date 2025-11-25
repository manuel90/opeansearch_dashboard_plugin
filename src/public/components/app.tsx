import React, { useState, useEffect } from "react";
import { i18n } from "@osd/i18n";
import { FormattedMessage, I18nProvider } from "@osd/i18n/react";
import { BrowserRouter as Router } from "react-router-dom";

import {
  EuiButton,
  EuiHorizontalRule,
  EuiPage,
  EuiPageBody,
  EuiPageContent,
  EuiPageContentBody,
  EuiPageContentHeader,
  EuiPageHeader,
  EuiTitle,
  EuiText,
} from "@elastic/eui";

import UITodoList from "./UITodoList/index";
import { UITodoListProvider } from "../providers/UITodoListProvider";

import { CoreStart } from "../../../../src/core/public";
import { NavigationPublicPluginStart } from "../../../../src/plugins/navigation/public";

import { PLUGIN_ID, PLUGIN_NAME } from "../../common";

interface CustomPluginAppDeps {
  basename: string;
  notifications: CoreStart["notifications"];
  http: CoreStart["http"];
  navigation: NavigationPublicPluginStart;
}

export const CustomPluginApp = ({
  basename,
  notifications,
  http,
  navigation,
}: CustomPluginAppDeps) => {
  // Use React hooks to manage state.

  const onClickHandler = () => {
    
  };

  /*

  const onClickHandler = () => {
    // Use the core http service to make a response to the server API.
    //http.get("http://localhost:3000/api/custom_plugin/example").then((res) => {
    //http.get("http://localhost:3000/api/custom_plugin/example").then((res) => {
    http.post("/api/custom_plugin/tasks").then((res) => {
      //setTimestamp(res.time);
      // Use the core notifications service to display a success message.
      notifications.toasts.addSuccess(
        i18n.translate("customPlugin.dataUpdated", {
          defaultMessage: "Data updated",
        })
      );
    });
  };

  */

  // Render the application DOM.
  // Note that `navigation.ui.TopNavMenu` is a stateful component exported on the `navigation` plugin's start contract.
  return (
    <Router basename={basename}>
      <I18nProvider>
        <UITodoListProvider>
          <navigation.ui.TopNavMenu
            appName={PLUGIN_ID}
            showSearchBar={true}
            useDefaultBehaviors={true}
          />
          <EuiPage restrictWidth="1000px">
            <EuiPageBody component="main">
              <EuiPageHeader>
                <EuiTitle size="l">
                  <h1>
                    <FormattedMessage
                      id="customPlugin.helloWorldText"
                      defaultMessage="{name}"
                      values={{ name: PLUGIN_NAME }}
                    />
                  </h1>
                </EuiTitle>
              </EuiPageHeader>
              <EuiPageContent>
                <EuiPageContentHeader>
                  <EuiTitle>
                    <h2>
                      TO-DO Tasks
                    </h2>
                  </EuiTitle>
                </EuiPageContentHeader>
                <EuiPageContentBody>
                  <EuiText>
                    <UITodoList />
                  </EuiText>
                </EuiPageContentBody>
              </EuiPageContent>
            </EuiPageBody>
          </EuiPage>
        </UITodoListProvider>
      </I18nProvider>
    </Router>
  );
};
