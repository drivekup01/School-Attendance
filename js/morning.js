import {boot} from './shell.js?v=20261201-proxy1';
import {attendancePage} from './attendance.js?v=20261201-proxy1';
boot('morning',ctx=>attendancePage(ctx,'morning'));
