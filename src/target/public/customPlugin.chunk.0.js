(window["customPlugin_bundle_jsonpfunction"] = window["customPlugin_bundle_jsonpfunction"] || []).push([[0],{

/***/ "./public/application.tsx":
/*!********************************!*\
  !*** ./public/application.tsx ***!
  \********************************/
/*! exports provided: renderApp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "renderApp", function() { return renderApp; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_app__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/app */ "./public/components/app.tsx");



const renderApp = ({
  notifications,
  http
}, {
  navigation
}, {
  appBasePath,
  element
}) => {
  react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_app__WEBPACK_IMPORTED_MODULE_2__["CustomPluginApp"], {
    basename: appBasePath,
    notifications: notifications,
    http: http,
    navigation: navigation
  }), element);
  return () => react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.unmountComponentAtNode(element);
};

/***/ }),

/***/ "./public/components/UITodoList/index.tsx":
/*!************************************************!*\
  !*** ./public/components/UITodoList/index.tsx ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return UITodoList; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _hooks_useTodoList__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useTodoList */ "./public/hooks/useTodoList.ts");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _shared_interfaces_models__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../shared/interfaces/models */ "./shared/interfaces/models.ts");



// UI Components


function UITodoList() {
  const {
    items,
    textUpdateTitle,
    setTextUpdateTitle,
    idEdit,
    setIdEdit,
    textNewTask,
    setTextNewTask,
    addNewTask,
    onDeleteTask,
    onUpdateTask,
    onCompleteTask
  } = Object(_hooks_useTodoList__WEBPACK_IMPORTED_MODULE_1__["useTodoList"])();
  const getRowProps = taskRow => {
    return {
      'data-testsubj': `row-task-item`,
      className: 'custom-task-item'
      // onClick: () => {},
    };
  };

  let actions = [{
    name: 'Complete',
    description: 'Complete this task',
    icon: 'check',
    type: 'icon',
    onClick: task => onCompleteTask(task.id)
  }, {
    name: task => task.id ? 'Delete' : 'Remove',
    description: 'Delete this task',
    icon: 'trash',
    color: 'danger',
    type: 'icon',
    onClick: task => onDeleteTask(task.id),
    isPrimary: true
  }, {
    name: 'Edit',
    isPrimary: true,
    description: 'Edit this task',
    icon: 'pencil',
    type: 'icon',
    onClick: task => {
      setTextUpdateTitle(task.title);
      setIdEdit(task.id);
    }
  }];
  const columns = [{
    field: 'title',
    name: 'Title',
    mobileOptions: {
      render: task => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, task.title),
      header: false,
      truncateText: false,
      enlarge: true,
      width: '100%'
    }
  }, {
    field: 'created_at',
    name: 'Created at',
    render: createdAt => createdAt ? createdAt.toString() : '- No date -'
  }, {
    field: 'status',
    name: 'Status',
    render: status => {
      const color = status == _shared_interfaces_models__WEBPACK_IMPORTED_MODULE_3__["TaskStatus"].Completed ? 'success' : 'danger';
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiHealth"], {
        color: color
      }, status);
    }
  }, {
    name: 'Actions',
    actions
  }];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h2", null, "Look you list here:")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiBasicTable"], {
    "data-testid": "tbl_todo_list",
    tableCaption: "",
    items: items,
    rowHeader: "title",
    columns: columns,
    rowProps: getRowProps
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiSpacer"], {
    size: "m"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormFieldset"], {
    legend: {
      children: "Add Task"
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      addNewTask();
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormControlLayout"], {
    isLoading: false,
    fullWidth: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    "data-testid": "input_new_item",
    value: textNewTask,
    onChange: e => setTextNewTask(e.target.value),
    type: "text",
    className: "euiFieldText euiFieldText--fullWidth"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButton"], {
    "data-testid": "button_add",
    fill: true,
    iconType: "plusInCircle",
    onClick: addNewTask
  }, "Add"))))), idEdit && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiModal"], {
    onClose: () => setIdEdit(null)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiModalHeaderTitle"], null, "Edit Task")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiModalBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormControlLayout"], {
    isLoading: false,
    fullWidth: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    "data-testid": "input_update_item",
    value: textUpdateTitle,
    onChange: e => setTextUpdateTitle(e.target.value),
    type: "text",
    className: "euiFieldText euiFieldText--fullWidth"
  })), ","), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiModalFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButton"], {
    onClick: () => onUpdateTask(idEdit, textUpdateTitle),
    fill: true
  }, "Save"))));
}

/***/ }),

/***/ "./public/components/app.tsx":
/*!***********************************!*\
  !*** ./public/components/app.tsx ***!
  \***********************************/
/*! exports provided: CustomPluginApp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CustomPluginApp", function() { return CustomPluginApp; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-router-dom */ "react-router-dom");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_router_dom__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _UITodoList_index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UITodoList/index */ "./public/components/UITodoList/index.tsx");
/* harmony import */ var _providers_UITodoListProvider__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../providers/UITodoListProvider */ "./public/providers/UITodoListProvider/index.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common */ "./common/index.ts");







const CustomPluginApp = ({
  basename,
  notifications,
  http,
  navigation
}) => {
  // Use React hooks to manage state.

  const onClickHandler = () => {};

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
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_2__["BrowserRouter"], {
    basename: basename
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["I18nProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_providers_UITodoListProvider__WEBPACK_IMPORTED_MODULE_5__["UITodoListProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(navigation.ui.TopNavMenu, {
    appName: _common__WEBPACK_IMPORTED_MODULE_6__["PLUGIN_ID"],
    showSearchBar: true,
    useDefaultBehaviors: true
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPage"], {
    restrictWidth: "1000px"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPageBody"], {
    component: "main"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPageHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiTitle"], {
    size: "l"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "customPlugin.helloWorldText",
    defaultMessage: "{name}",
    values: {
      name: _common__WEBPACK_IMPORTED_MODULE_6__["PLUGIN_NAME"]
    }
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPageContent"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPageContentHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h2", null, "TO-DO Tasks"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPageContentBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_UITodoList_index__WEBPACK_IMPORTED_MODULE_4__["default"], null)))))))));
};

/***/ }),

/***/ "./public/hooks/useArrayState.ts":
/*!***************************************!*\
  !*** ./public/hooks/useArrayState.ts ***!
  \***************************************/
/*! exports provided: useArrayState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useArrayState", function() { return useArrayState; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Author: Manuel Antonio Lopez Lara
 */

//Interfaces and types

function useArrayState(initialState = []) {
  const [state, setState] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(initialState);
  const add = newValue => {
    setState(currentState => {
      return [...currentState, newValue];
    });
    return newValue;
  };
  const remove = index => {
    setState(currentState => {
      const newState = [...currentState];
      newState.splice(index, 1);
      const returnVal = [...newState];
      return [...newState];
    });
    return index;
  };
  const removeById = (keyId, id) => {
    setState(currentState => {
      const idxItemFound = currentState.findIndex(item => item[keyId] === id);
      if (idxItemFound !== -1) {
        const newState = [...currentState];
        newState.splice(idxItemFound, 1);
        return newState;
      }
      return currentState;
    });
  };
  const set = (index, newValue) => {
    if (typeof index === "string") {
      index = parseInt(index);
    }
    setState(prevItems => {
      const returnVal = prevItems.map((item, idx) => idx === index ? {
        ...newValue
      } : item);
      return returnVal;
    });
    return newValue;
  };
  const setBy = (keyId, id, newValue) => {
    setState(prevItems => {
      const returnVal = prevItems.map(item => item[keyId] === id ? {
        ...newValue
      } : item);
      return returnVal;
    });
    return newValue;
  };
  const change = values => {
    setState([...values]);
  };
  const find = (value, attribute = null) => {
    if (attribute !== null) {
      return state.findIndex(item => item[attribute] === value[attribute]);
    }
    return state.findIndex(item => item === value);
  };
  const findBy = (keyId, id) => {
    return state.find(item => item[keyId] === id) || null;
  };
  const exists = (value, attribute = null) => {
    return find(value, attribute) !== -1;
  };
  return [state, {
    add,
    remove,
    set,
    change,
    exists,
    find,
    findBy,
    setBy,
    removeById
  }];
}

/***/ }),

/***/ "./public/hooks/useTodoList.ts":
/*!*************************************!*\
  !*** ./public/hooks/useTodoList.ts ***!
  \*************************************/
/*! exports provided: useTodoList */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useTodoList", function() { return useTodoList; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _providers_UITodoListProvider_hook__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../providers/UITodoListProvider/hook */ "./public/providers/UITodoListProvider/hook.ts");
/* harmony import */ var _shared_interfaces_models__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../shared/interfaces/models */ "./shared/interfaces/models.ts");


//Hooks


//Interfaces and types


//import { useOpenSearchDashboards } from '../../../../src/core/public';

function useTodoList() {
  const {
    items,
    fnItems
  } = Object(_providers_UITodoListProvider_hook__WEBPACK_IMPORTED_MODULE_1__["default"])();

  //const { notifications } = useOpenSearchDashboards().services;

  const [textNewTask, setTextNewTask] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])("");
  const [textUpdateTitle, setTextUpdateTitle] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])("");
  const [isModalEditOpen, setIsModalEditOpen] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);
  const [idEdit, setIdEdit] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(null);
  const addNewTask = async () => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'osd-xsrf': 'true'
        },
        body: JSON.stringify({
          title: textNewTask,
          status: _shared_interfaces_models__WEBPACK_IMPORTED_MODULE_2__["TaskStatus"].Pending
        })
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Error creating task: ${err}`);
      }
      const newTask = await response.json();
      fnItems.add(newTask);
      setTextNewTask("");
    } catch (error) {
      console.error(error);
    }
  };

  /**
   * Loads the TODO list of tasks.
   */
  const loadTasks = async () => {
    try {
      const response = await fetch("/api/tasks");
      if (!response.ok) {
        throw new Error(`Error getting the tasks`);
      }
      const result = await response.json();
      fnItems.change(result.items);

      /*notifications.toasts.addSuccess({
        title: 'Success!',
        text: 'Your operation was successful.',
      });*/
    } catch (error) {
      /*notifications.toasts.addDanger({
        title: 'Error',
        text: 'Something went wrong.',
      });*/
    }
  };

  /**
   * 
   * @param id 
   */
  const onDeleteTask = async id => {
    try {
      if (!id) {
        throw new Error("ID is not valid.");
      }
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          //'Content-Type': 'application/json',
          'osd-xsrf': 'true'
        }
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Error deleting task: ${err}`);
      }

      //await response.json();
      fnItems.removeById("id", id);
    } catch (error) {
      console.error(error);
    }
  };

  /**
   * 
   * @param id 
   * @param title 
   */
  const onUpdateTask = async (id, title) => {
    try {
      if (!id) {
        throw new Error("ID is not valid.");
      }
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'osd-xsrf': 'true'
        },
        body: JSON.stringify({
          title: title
        })
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Error updating task: ${err}`);
      }
      const task = fnItems.findBy('id', id);
      if (!task) {
        throw new Error(`Task not found.`);
      }
      //await response.json();
      fnItems.setBy('id', id, {
        ...task,
        title
      });
      setIdEdit(null);
    } catch (error) {
      console.error(error);
    }
  };
  const onUpdateStatusTask = async (id, newStatus) => {
    try {
      if (!id) {
        throw new Error("ID is not valid.");
      }
      const task = fnItems.findBy('id', id);
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'osd-xsrf': 'true'
        },
        body: JSON.stringify({
          title: task.title,
          status: newStatus
        })
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Error updating task: ${err}`);
      }
      if (!task) {
        throw new Error(`Task not found.`);
      }
      fnItems.setBy('id', id, {
        ...task,
        status: newStatus
      });
      setIdEdit(null);
    } catch (error) {
      console.error(error);
    }
  };
  const onCompleteTask = id => {
    onUpdateStatusTask(id, _shared_interfaces_models__WEBPACK_IMPORTED_MODULE_2__["TaskStatus"].Completed);
  };
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    loadTasks();
  }, []);
  return {
    items,
    fnItems,
    textNewTask,
    setTextNewTask,
    isModalEditOpen,
    setIsModalEditOpen,
    idEdit,
    setIdEdit,
    textUpdateTitle,
    setTextUpdateTitle,
    addNewTask,
    onDeleteTask,
    onUpdateTask,
    onCompleteTask
  };
}

/***/ }),

/***/ "./public/providers/UITodoListProvider/context.ts":
/*!********************************************************!*\
  !*** ./public/providers/UITodoListProvider/context.ts ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const UITodoListProviderContext = /*#__PURE__*/Object(react__WEBPACK_IMPORTED_MODULE_0__["createContext"])(null);
/* harmony default export */ __webpack_exports__["default"] = (UITodoListProviderContext);

/***/ }),

/***/ "./public/providers/UITodoListProvider/hook.ts":
/*!*****************************************************!*\
  !*** ./public/providers/UITodoListProvider/hook.ts ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return useUITodoListProviderHook; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./context */ "./public/providers/UITodoListProvider/context.ts");


//Providers

function useUITodoListProviderHook() {
  const context = Object(react__WEBPACK_IMPORTED_MODULE_0__["useContext"])(_context__WEBPACK_IMPORTED_MODULE_1__["default"]);
  if (!context) {
    throw new Error("useUITodoListProvider must be used within an UITodoListProvider");
  }
  return context;
}

/***/ }),

/***/ "./public/providers/UITodoListProvider/index.tsx":
/*!*******************************************************!*\
  !*** ./public/providers/UITodoListProvider/index.tsx ***!
  \*******************************************************/
/*! exports provided: UITodoListProvider */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UITodoListProvider", function() { return UITodoListProvider; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./context */ "./public/providers/UITodoListProvider/context.ts");
/* harmony import */ var _useUITodoListProvider__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useUITodoListProvider */ "./public/providers/UITodoListProvider/useUITodoListProvider.ts");
//Context



//Hooks


//Interfaces and types

const UITodoListProvider = ({
  children
}) => {
  const values = Object(_useUITodoListProvider__WEBPACK_IMPORTED_MODULE_2__["default"])();
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_context__WEBPACK_IMPORTED_MODULE_1__["default"].Provider, {
    value: values
  }, children);
};

/***/ }),

/***/ "./public/providers/UITodoListProvider/useUITodoListProvider.ts":
/*!**********************************************************************!*\
  !*** ./public/providers/UITodoListProvider/useUITodoListProvider.ts ***!
  \**********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return useUITodoListProvider; });
/* harmony import */ var _hooks_useArrayState__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../hooks/useArrayState */ "./public/hooks/useArrayState.ts");
"use client";



//Interfaces and types

function useUITodoListProvider() {
  const [items, fnItems] = Object(_hooks_useArrayState__WEBPACK_IMPORTED_MODULE_0__["useArrayState"])([]);
  return {
    items,
    fnItems
  };
}

/***/ }),

/***/ "./shared/interfaces/models.ts":
/*!*************************************!*\
  !*** ./shared/interfaces/models.ts ***!
  \*************************************/
/*! exports provided: TaskStatus */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TaskStatus", function() { return TaskStatus; });
let TaskStatus = /*#__PURE__*/function (TaskStatus) {
  TaskStatus["Completed"] = "completed";
  TaskStatus["Pending"] = "pending";
  return TaskStatus;
}({});

/***/ })

}]);
//# sourceMappingURL=customPlugin.chunk.0.js.map