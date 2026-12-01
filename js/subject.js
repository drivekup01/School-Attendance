import {boot} from './shell.js?v=20261201-proxy1';
import {attendancePage} from './attendance.js?v=20261201-clean1';
boot('subject',ctx=>attendancePage(ctx,'subject'));
