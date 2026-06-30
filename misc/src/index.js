// common-libs
import "./babel-runtime";
import * as core from "@material-ui/core";
import * as lab from "@material-ui/lab";
import * as icons from "@material-ui/icons";
console.log(core, lab, icons);
import "acorn";
import "classnames";
import * as dateFn from "date-fns";
import * as dateFnEsm from "date-fns/esm";
console.log(dateFn, dateFnEsm);
import "jquery";
import "lodash";
import * as lodashEs from "lodash-es";
console.log(lodashEs);
import "moment";
import "react";
import "react-dom";
import "redux";
import * as rxjs from "rxjs";
console.log(rxjs);
import * as underscore from "underscore";
import * as underscoreModules from "underscore/modules/index-all";
console.log(underscore, underscoreModules);
import { NIL, parse, stringify, v1, v3, v4, v5, validate, version } from "uuid";
console.log(NIL, parse, stringify, v1, v3, v4, v5, validate, version);
import "vue";
import "zone.js";

// common-libs-chunks
import("./babel-runtime");
import("@material-ui/core");
import("@material-ui/lab");
import("@material-ui/icons");
import("acorn");
import("classnames");
import("date-fns");
import("date-fns/esm");
import("jquery");
import("lodash");
import("lodash-es");
import("moment");
import("react");
import("react-dom");
import("redux");
import("rxjs");
import("underscore");
import("underscore/modules/index-all");
import("uuid");
import("vue");
import("zone.js");

// atlaskit-editor
// benchmark from parcel-benchmark
import React from "react";
import ReactDOM from "react-dom";
import { Editor } from "@atlaskit/editor-core";

ReactDOM.render(
  React.createElement(Editor, {
    placeholder: "editor",
    appearance: "comment",
    test: "Hello World",
  }),
  document.getElementById("react-root"),
);

console.log("Hello World");
