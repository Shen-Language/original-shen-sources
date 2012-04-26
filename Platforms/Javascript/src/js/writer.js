/*
# The License
 
	The user is free to produce commercial applications with the software, to
distribute these applications in source or binary form, and to charge monies
for them as he sees fit and in concordance with the laws of the land subject
to the following license.
 
1. The license applies to all the software and all derived software and must
   appear on such.

2. It is illegal to distribute the software without this license attached to
	 it and use of the software implies agreement with the license as such. It
	 is illegal for anyone who is not the copyright holder to tamper with or
	 change the license.

3. Neither the names of Lambda Associates or the copyright holder may be used
	 to endorse or promote products built using the software without specific
	 prior written permission from the copyright holder.

4. That possession of this license does not confer on the copyright holder any
	 special contractual obligation towards the user. That in no event shall the
	 copyright holder be liable for any direct, indirect, incidental, special,
	 exemplary or consequential damages (including but not limited to
	 procurement of substitute goods or services, loss of use, data, or profits;
	 or business interruption), however caused and on any theory of liability,
	 whether in contract, strict liability or tort (including negligence)
	 arising in any way out of the use of the software, even if advised of the
	 possibility of such damage.

5. It is permitted for the user to change the software, for the purpose of
	 improving performance, correcting an error, or porting to a new platform,
	 and distribute the modified version of Shen (hereafter the modified
	 version) provided the resulting program conforms in all respects to the
	 Shen standard and is issued under that title. The user must make it clear
	 with his distribution that he/she is the author of the changes and what
	 these changes are and why. 
	 
6. Derived versions of this software in whatever form are subject to the same
	 restrictions. In particular it is not permitted to make derived copies of
	 this software which do not conform to the Shen standard or appear under a
	 different title.

7. It is permitted to distribute versions of Shen which incorporate libraries,
	 graphics or other facilities which are not part of the Shen standard.

For an explication of this license see
http://www.lambdassociates.org/News/june11/license.htm which explains this
license in full.
*/

;

function shen_print(V1040) {
  if (V1040 == undefined) return shen_print;
  return (shen_tail_call(shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), [shen_type_cons, "~", [shen_type_cons, "S", []]]), [shen_tuple, V1040, [shen_type_symbol, "shen_skip"]])), shen_tail_call(shen_stinput, 0)),
  V1040);
}
shen_print;

function shen_format(V1041) {
  if (V1041 == undefined) return shen_format;
  return (function lambda1777(V1042) {return (V1042 == undefined) ? lambda1777 : new Shen_tco_obj(function() {return (function lambda1776(V1043) {return (V1043 == undefined) ? lambda1776 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V1041);})) ? (shen_tail_call(shen_intoutput, V1042)([shen_tuple, V1043, []])) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1041);})) ? (shen_tail_call(shen_intmake_string, V1042)([shen_tuple, V1043, []])) : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_explode, V1042)), V1043))(V1041))));});});});});
}
shen_format;

function shen_intoutput(V1048) {
  if (V1048 == undefined) return shen_intoutput;
  return (function lambda1778(V1049) {return (V1049 == undefined) ? lambda1778 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]), "Shen hushed");})) ? "Shen hushed" : ((shen_tail_call(function() {return shen_equal$question$_js("Shen unhushed", V1048);})) ? "Shen unhushed" : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1048)), V1049))(shen_tail_call(shen_stinput, 0)))));});});
}
shen_intoutput;

function shen_interror(V1050) {
  if (V1050 == undefined) return shen_interror;
  return (function lambda1779(V1051) {return (V1051 == undefined) ? lambda1779 : new Shen_tco_obj(function() {return (shen_simple_error(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1050)), V1051)));});});
}
shen_interror;

function shen_intmake_string(V1052) {
  if (V1052 == undefined) return shen_intmake_string;
  return (function lambda1780(V1053) {return (V1053 == undefined) ? lambda1780 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1052))(V1053));});});
}
shen_intmake_string;

function shen_ms_h(V1056) {
  if (V1056 == undefined) return shen_ms_h;
  return (function lambda1781(V1057) {return (V1057 == undefined) ? lambda1781 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1056))) ? "" : (((shen_is_type_js(V1056, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V1056[1]);}) && (shen_is_type_js(V1056[2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("%", V1056[2][1]);}))))) ? (shen_tail_call(shen_n_$gt$string, 10) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2][2]), V1057)) : (((shen_is_type_js(V1056, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V1056[1]);}) && (shen_is_type_js(V1056[2], shen_type_cons) && (shen_is_type_js(V1057, shen_tuple) && shen_tail_call(shen_tail_call(shen_element$question$, V1056[2][1]), [shen_type_cons, "A", [shen_type_cons, "S", [shen_type_cons, "R", []]]])))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1056[2][1]), shen_tail_call(shen_fst, V1057)) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2][2]), shen_tail_call(shen_snd, V1057))) : ((shen_is_type_js(V1056, shen_type_cons)) ? (V1056[1] + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2]), V1057)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_ms_h"]))))));});});
}
shen_ms_h;

function shen_ob_$gt$str(V1058) {
  if (V1058 == undefined) return shen_ob_$gt$str;
  return (function lambda1785(V1059) {return (V1059 == undefined) ? lambda1785 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1059))) ? ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? "()" : "[]") : ((shen_tail_call(function() {return shen_equal$question$_js(V1059, shen_tail_call(shen_vector, 0));})) ? "<>" : ((shen_is_type_js(V1059, shen_type_cons)) ? (shen_get_fn_js(shen_cn_all)(shen_tail_call(shen_tail_call(shen_append, ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? [shen_type_cons, "(", []] : [shen_type_cons, "[", []])), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), V1059[1]), []]), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"])), (function lambda1782(Z) {return (Z == undefined) ? lambda1782 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), Z), []]];});})), V1059[2])), ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? [shen_type_cons, ")", []] : [shen_type_cons, "]", []])))))) : ((shen_vector$question$_js(V1059)) ? ((function(L) {return new Shen_tco_obj(function() {return ((function(E) {return new Shen_tco_obj(function() {return ((function(V) {return new Shen_tco_obj(function() {return V;});})(("<" + (E + ">"))))
;});})(shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1783(Z) {return (Z == undefined) ? lambda1783 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), shen_tail_call(shen_get_fn_js(shen_blank_fail), Z)), []]];});})), L)))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1059), 1)))
 : ((((!(typeof(V1059) == 'string')) && shen_absvector$question$_js(V1059))) ? new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), "A"), shen_tail_call(shen_absvector_ref_js(V1059, 0), V1059));}, function(Ignore) {return shen_tail_call((function(L) {return new Shen_tco_obj(function() {return shen_tail_call((function(E) {return new Shen_tco_obj(function() {return shen_tail_call((function(V) {return new Shen_tco_obj(function() {return V;});}), ("<" + (E + ">")))
;});}), shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1784(Z) {return (Z == undefined) ? lambda1784 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), Z), []]];});})), L))))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1059), 0))
;});}) : ((shen_tail_call(function() {return shen_equal$question$_js(V1059, [shen_type_symbol, "shen_vector_failure_object"]);})) ? "..." : (((shen_tail_call(function() {return shen_equal$question$_js(V1058, "A");}) && (typeof(V1059) == 'string'))) ? V1059 : (shen_str(V1059)))))))));});});
}
shen_ob_$gt$str;

function shen_blank_fail(X) {
  if (X == undefined) return shen_blank_fail;
  return ((shen_tail_call(function() {return shen_equal$question$_js(X, shen_fail_obj);})) ? [shen_type_symbol, "shen_vector_failure_object"] : X);
}
shen_blank_fail;

function shen_tuple(V1060) {
  if (V1060 == undefined) return shen_tuple;
  return (shen_tail_call(shen_intmake_string, "(@p ~S ~S)")([shen_tuple, shen_tail_call(shen_fst, V1060), [shen_tuple, shen_tail_call(shen_snd, V1060), []]]));
}
shen_tuple;

function shen_cn_all(V1061) {
  if (V1061 == undefined) return shen_cn_all;
  return (((shen_empty$question$_js(V1061))) ? "" : ((shen_is_type_js(V1061, shen_type_cons)) ? (V1061[1] + shen_tail_call(shen_get_fn_js(shen_cn_all), V1061[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cn_all"]))));
}
shen_cn_all;

function shen_xmapcan(V1074) {
  if (V1074 == undefined) return shen_xmapcan;
  return (function lambda1787(V1075) {return (V1075 == undefined) ? lambda1787 : new Shen_tco_obj(function() {return (function lambda1786(V1076) {return (V1076 == undefined) ? lambda1786 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1076))) ? [] : ((shen_tail_call(function() {return shen_equal$question$_js(0, V1074);})) ? [shen_type_cons, "... etc", []] : ((shen_is_type_js(V1076, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(V1075), V1076[1]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (V1074 - 1)), V1075), V1076[2]))) : [shen_type_cons, " |", shen_tail_call(shen_get_fn_js(V1075), V1076)])));});});});});
}
shen_xmapcan;

function shen_vector_$gt$list(V1077) {
  if (V1077 == undefined) return shen_vector_$gt$list;
  return (function lambda1788(V1078) {return (V1078 == undefined) ? lambda1788 : new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Y, [shen_type_symbol, "shen_out_of_range"]);})) ? [] : [shen_type_cons, Y, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1077), (V1078 + 1))]);});})(trap_error_js(function() {return shen_absvector_ref_js(V1077, V1078);}, function(E) {return [shen_type_symbol, "shen_out_of_range"];})))
;});});
}
shen_vector_$gt$list;

