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

function js_str_js_from_shen$asterisk$(V876) {
  if (V876 == undefined) return js_str_js_from_shen$asterisk$;
  return (function lambda1306(V877) {return (V877 == undefined) ? lambda1306 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("", V876);})) ? V877 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("-", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "_"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("_", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$_"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("$", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("'", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$quote$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("`", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$bquote$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("/", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$slash$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("*", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$asterisk$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("+", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$plus$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("%", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$percent$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("=", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$eq$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("?", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$question$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("!", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$excl$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(">", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$gt$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("<", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$lt$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(".", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$dot$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("|", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$bar$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("#", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$sharp$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("~", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$tilde$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(":", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$colon$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(";", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$sc$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("@", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$at$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("&", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$amp$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("{", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$cbraceopen$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("}", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$cbraceclose$"))) : ((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876)) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + V876[0]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_str_js_from_shen$asterisk$"]))))))))))))))))))))))))))));});});
}
js_str_js_from_shen$asterisk$;

function js_str_js_from_shen(V878) {
  if (V878 == undefined) return js_str_js_from_shen;
  return ((shen_tail_call(shen_tail_call(shen_element$question$, V878), [shen_type_cons, "return", [shen_type_cons, "new", [shen_type_cons, "delete", [shen_type_cons, "function", [shen_type_cons, "while", [shen_type_cons, "for", [shen_type_cons, "var", [shen_type_cons, "if", [shen_type_cons, "do", [shen_type_cons, "in", [shen_type_cons, "super", []]]]]]]]]]]])) ? ("shen_" + V878) : (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), V878)("")));
}
js_str_js_from_shen;

function js_sym_js_from_shen(V879) {
  if (V879 == undefined) return js_sym_js_from_shen;
  return shen_intern_js(shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V879)));
}
js_sym_js_from_shen;

(shen_globals[[shen_type_symbol, "js_js_backslash"][1]] = shen_tail_call(shen_n_$gt$string, 92));

(shen_globals[[shen_type_symbol, "js_js_dquote"][1]] = shen_tail_call(shen_n_$gt$string, 34));

function js_esc_string(V880) {
  if (V880 == undefined) return js_esc_string;
  return (function lambda1307(V881) {return (V881 == undefined) ? lambda1307 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("", V880);})) ? V881 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && (shen_tail_call(function() {return shen_equal$question$_js(V880[0], shen_tail_call(shen_value, [shen_type_symbol, "js_js_backslash"]));}) || shen_tail_call(function() {return shen_equal$question$_js(V880[0], shen_tail_call(shen_value, [shen_type_symbol, "js_js_dquote"]));})))) ? ((function(P) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~A"), [shen_tuple, V881, [shen_tuple, P, [shen_tuple, V880[0], []]]])));});})(shen_tail_call(shen_value, [shen_type_symbol, "js_js_backslash"])))
 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_string_$gt$n, V880[0]), 10);}))) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + "\\x0a"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_string_$gt$n, V880[0]), 13);}))) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + "\\x0d"))) : ((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880)) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + V880[0]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_esc_string"])))))));});});
}
js_esc_string;

(shen_globals[[shen_type_symbol, "js_js_int_funcs"][1]] = [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], []], [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "string$question$"], [shen_type_cons, [shen_type_symbol, "number$question$"], [shen_type_cons, [shen_type_symbol, "symbol$question$"], [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_symbol, "vector$question$"], [shen_type_cons, [shen_type_symbol, "absvector$question$"], [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "intern"], [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_symbol, "close"], [shen_type_cons, [shen_type_symbol, "absvector"], [shen_type_cons, [shen_type_symbol, "str"], [shen_type_cons, [shen_type_symbol, "tlstr"], [shen_type_cons, [shen_type_symbol, "n_$gt$string"], [shen_type_cons, [shen_type_symbol, "empty$question$"], []]]]]]]]]]]]]]]]]]]]]], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "Y"], []]], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "$slash$"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$lt$_address"], [shen_type_cons, [shen_type_symbol, "cn"], [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "js_write_byte"], []]]]]]]]]]]]]]]]]]]], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "Y"], [shen_type_cons, [shen_type_symbol, "Z"], []]]], [shen_type_cons, [shen_type_symbol, "address_$gt$"], [shen_type_cons, [shen_type_symbol, "open"], []]]], []]]]);

(shen_globals[[shen_type_symbol, "shen_js_rename_sym"][1]] = [shen_type_cons, [shen_type_symbol, "load"], [shen_type_cons, [shen_type_symbol, "print"], [shen_type_cons, [shen_type_symbol, "eval"], [shen_type_cons, [shen_type_symbol, "read"], [shen_type_cons, [shen_type_symbol, "js_readline"], [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "js_write"], [shen_type_cons, [shen_type_symbol, "js_putstr"], []]]]]]]]]);

function js_js_int_func$asterisk$$question$(V886) {
  if (V886 == undefined) return js_js_int_func$asterisk$$question$;
  return (function lambda1308(V887) {return (V887 == undefined) ? lambda1308 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V887))) ? false : (((shen_is_type_js(V887, shen_type_cons) && shen_is_type_js(V887[1], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_element$question$, V886), V887[1][2]) || shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_int_func$asterisk$$question$), V886), V887[2])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_int_func$asterisk$$question$"]))));});});
}
js_js_int_func$asterisk$$question$;

function js_js_int_func$question$(V888) {
  if (V888 == undefined) return js_js_int_func$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V888);})) ? true : (shen_tail_call(shen_get_fn_js(js_js_int_func$asterisk$$question$), V888)(shen_tail_call(shen_value, [shen_type_symbol, "js_js_int_funcs"]))));
}
js_js_int_func$question$;

function js_cut_shen_prefix(V889) {
  if (V889 == undefined) return js_cut_shen_prefix;
  return (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V889) && (shen_tail_call(function() {return shen_equal$question$_js("s", V889[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V889)) && (shen_tail_call(function() {return shen_equal$question$_js("h", shen_tail_call(shen_tlstr, V889)[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))) && (shen_tail_call(function() {return shen_equal$question$_js("e", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))) && (shen_tail_call(function() {return shen_equal$question$_js("n", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))) && shen_tail_call(function() {return shen_equal$question$_js("-", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))[0]);}))))))))))) ? (shen_tlstr(shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V889) && (shen_tail_call(function() {return shen_equal$question$_js("s", V889[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V889)) && (shen_tail_call(function() {return shen_equal$question$_js("h", shen_tail_call(shen_tlstr, V889)[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))) && (shen_tail_call(function() {return shen_equal$question$_js("e", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))) && (shen_tail_call(function() {return shen_equal$question$_js("n", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))) && shen_tail_call(function() {return shen_equal$question$_js("_", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))[0]);}))))))))))) ? (shen_tlstr(shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))))) : V889));
}
js_cut_shen_prefix;

(shen_globals[[shen_type_symbol, "shen_nonfunc_symbol"][1]] = [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_symbol, "cond"], [shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, [shen_type_symbol, "type"], [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_symbol, "out"], [shen_type_cons, true, [shen_type_cons, false, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, [shen_type_symbol, "declare"], []]]]]]]]]]]]]]]]]);

function js_func_name(V895) {
  if (V895 == undefined) return js_func_name;
  return (function lambda1309(V896) {return (V896 == undefined) ? lambda1309 : new Shen_tco_obj(function() {return ((((!shen_tail_call(shen_tail_call(shen_element$question$, V895), V896)) && ((!shen_tail_call(shen_tail_call(shen_element$question$, V895), shen_tail_call(shen_value, [shen_type_symbol, "shen_nonfunc_symbol"]))) && (shen_tail_call(shen_tail_call(shen_element$question$, V895), shen_tail_call(shen_value, [shen_type_symbol, "shen_js_rename_sym"])) || (shen_tail_call(shen_get_fn_js(js_js_int_func$question$), V895) || (shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V895) || shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"]))))))) ? shen_intern_js(("shen_" + shen_tail_call(shen_get_fn_js(js_cut_shen_prefix), shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V895))))) : ((shen_is_type_js(V895, shen_type_symbol)) ? (shen_get_fn_js(js_sym_js_from_shen)(V895)) : V895));});});
}
js_func_name;

function js_esc_obj(V902) {
  if (V902 == undefined) return js_esc_obj;
  return (function lambda1310(V903) {return (V903 == undefined) ? lambda1310 : new Shen_tco_obj(function() {return (((typeof(V902) == 'string')) ? (shen_tail_call(shen_intmake_string, "\"~A\"")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_esc_string), V902), ""), []])) : ((shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V902)) ? (shen_tail_call(shen_get_fn_js(js_func_name), V902)(V903)) : V902));});});
}
js_esc_obj;

function js_str_join$asterisk$(V904) {
  if (V904 == undefined) return js_str_join$asterisk$;
  return (function lambda1312(V905) {return (V905 == undefined) ? lambda1312 : new Shen_tco_obj(function() {return (function lambda1311(V906) {return (V906 == undefined) ? lambda1311 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V904))) ? V906 : (((shen_is_type_js(V904, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("", V906);}))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V904[2]), V905)(V904[1])) : ((shen_is_type_js(V904, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V904[2]), V905)(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~A"), [shen_tuple, V906, [shen_tuple, V905, [shen_tuple, V904[1], []]]]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_str_join$asterisk$"])))));});});});});
}
js_str_join$asterisk$;

function js_str_join(V907) {
  if (V907 == undefined) return js_str_join;
  return (function lambda1313(V908) {return (V908 == undefined) ? lambda1313 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V907), V908)(""));});});
}
js_str_join;

function js_arg_list(V909) {
  if (V909 == undefined) return js_arg_list;
  return (shen_tail_call(shen_get_fn_js(js_str_join), V909)(", "));
}
js_arg_list;

function js_tail_call_ret(V910) {
  if (V910 == undefined) return js_tail_call_ret;
  return (shen_tail_call(shen_intmake_string, "new Shen_tco_obj(function() {return ~A;})")([shen_tuple, V910, []]));
}
js_tail_call_ret;

function js_tail_call(V911) {
  if (V911 == undefined) return js_tail_call;
  return (shen_tail_call(shen_intmake_string, "shen_tail_call(function() {return ~A;})")([shen_tuple, V911, []]));
}
js_tail_call;

function js_emit_funcall(V912) {
  if (V912 == undefined) return js_emit_funcall;
  return (function lambda1315(V913) {return (V913 == undefined) ? lambda1315 : new Shen_tco_obj(function() {return (function lambda1314(V914) {return (V914 == undefined) ? lambda1314 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V914);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, V912, [shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), V913), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V914);})) ? (shen_get_fn_js(js_tail_call_ret)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_funcall), V912), V913), false))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_funcall"]))));});});});});
}
js_emit_funcall;

function js_get_func_obj(V919) {
  if (V919 == undefined) return js_get_func_obj;
  return (function lambda1317(V920) {return (V920 == undefined) ? lambda1317 : new Shen_tco_obj(function() {return (function lambda1316(V921) {return (V921 == undefined) ? lambda1316 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V921);})) ? (shen_tail_call(shen_intmake_string, "shen_get_fn_js(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V919), V920), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js(false, V921);}) && shen_is_type_js(V919, shen_type_symbol))) ? (shen_tail_call(shen_get_fn_js(js_func_name), V919)(V920)) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V921);})) ? V919 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_get_func_obj"])))));});});});});
}
js_get_func_obj;

function js_unwind_funcall(V922) {
  if (V922 == undefined) return js_unwind_funcall;
  return (function lambda1321(V923) {return (V923 == undefined) ? lambda1321 : new Shen_tco_obj(function() {return (function lambda1320(V924) {return (V924 == undefined) ? lambda1320 : new Shen_tco_obj(function() {return (function lambda1319(V925) {return (V925 == undefined) ? lambda1319 : new Shen_tco_obj(function() {return (function lambda1318(V926) {return (V926 == undefined) ? lambda1318 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V925)) && shen_tail_call(function() {return shen_equal$question$_js(true, V926);}))) ? (shen_tail_call(shen_intmake_string, "~A()")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), []])) : ((((shen_empty$question$_js(V925)) && shen_tail_call(function() {return shen_equal$question$_js(false, V926);}))) ? (shen_tail_call(shen_intmake_string, "shen_tail_call(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), []])) : (((shen_is_type_js(V925, shen_type_cons) && ((shen_empty$question$_js(V925[2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V926);})))) ? (shen_tail_call(shen_intmake_string, "(~A(~A))")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), [shen_tuple, V925[1], []]])) : (((shen_is_type_js(V925, shen_type_cons) && ((shen_empty$question$_js(V925[2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V926);})))) ? ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "shen_tail_call(~A, ~A)")([shen_tuple, F, [shen_tuple, V925[1], []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924)))
 : ((shen_is_type_js(V925, shen_type_cons)) ? ((function(S) {return new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), shen_tail_call(shen_tail_call(shen_intmake_string, S), [shen_tuple, F, [shen_tuple, V925[1], []]])), V923), false), V925[2])(V926));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924)))
;});})("shen_tail_call(~A, ~A)"))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_unwind_funcall"])))))));});});});});});});});});
}
js_unwind_funcall;

function js_tail_call_expr(V927) {
  if (V927 == undefined) return js_tail_call_expr;
  return (function lambda1322(V928) {return (V928 == undefined) ? lambda1322 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V927), V928)(false));});});
}
js_tail_call_expr;

function js_emit_let(V929) {
  if (V929 == undefined) return js_emit_let;
  return (function lambda1327(V930) {return (V930 == undefined) ? lambda1327 : new Shen_tco_obj(function() {return (function lambda1326(V931) {return (V931 == undefined) ? lambda1326 : new Shen_tco_obj(function() {return (function lambda1325(V932) {return (V932 == undefined) ? lambda1325 : new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return ((function(Fmt) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, Fmt)([shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), A), [shen_tuple, shen_tail_call(shen_get_fn_js(js_tail_call_ret), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V929), V930), V932)), [shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), B), []]]]));});})(((V932) ? "((function(~A) {return ~A;})(~A))~%" : "shen_tail_call((function(~A) {return ~A;}), ~A)~%")))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1324(X) {return (X == undefined) ? lambda1324 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_tail_call_expr), shen_tail_call(shen_tail, X))(V930));});})), V931)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1323(X) {return (X == undefined) ? lambda1323 : new Shen_tco_obj(function() {return (shen_get_fn_js(js_sym_js_from_shen)(shen_tail_call(shen_head, X)));});})), V931)))
;});});});});});});
}
js_emit_let;

function js_cond_case(V933) {
  if (V933 == undefined) return js_cond_case;
  return (function lambda1328(V934) {return (V934 == undefined) ? lambda1328 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_tail_call_expr), V933)(V934));});});
}
js_cond_case;

function js_emit_cond$asterisk$(V935) {
  if (V935 == undefined) return js_emit_cond$asterisk$;
  return (function lambda1330(V936) {return (V936 == undefined) ? lambda1330 : new Shen_tco_obj(function() {return (function lambda1329(V937) {return (V937 == undefined) ? lambda1329 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V935))) ? (shen_tail_call(shen_interror, "cond failure: no default branch")([])) : (((shen_is_type_js(V935, shen_type_cons) && (shen_is_type_js(V935[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V935[1][1]);}) && (shen_is_type_js(V935[1][2], shen_type_cons) && (shen_empty$question$_js(V935[1][2][2]))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V935[1][2][1]), V936)(V937)) : (((shen_is_type_js(V935, shen_type_cons) && (shen_is_type_js(V935[1], shen_type_cons) && (shen_is_type_js(V935[1][2], shen_type_cons) && (shen_empty$question$_js(V935[1][2][2])))))) ? (shen_tail_call(shen_intmake_string, "((~A) ? ~A : ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_cond_case), V935[1][1]), V936), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V935[1][2][1]), V936), V937), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond$asterisk$), V935[2]), V936), V937), []]]])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_cond$asterisk$"])))));});});});});
}
js_emit_cond$asterisk$;

function js_emit_cond(V938) {
  if (V938 == undefined) return js_emit_cond;
  return (function lambda1332(V939) {return (V939 == undefined) ? lambda1332 : new Shen_tco_obj(function() {return (function lambda1331(V940) {return (V940 == undefined) ? lambda1331 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond$asterisk$), V938), V939)(V940));});});});});
}
js_emit_cond;

function js_emit_lambda(V941) {
  if (V941 == undefined) return js_emit_lambda;
  return (function lambda1333(V942) {return (V942 == undefined) ? lambda1333 : new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return ((function(R) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, S)([shen_tuple, N, [shen_tuple, A, [shen_tuple, A, [shen_tuple, N, [shen_tuple, R, []]]]]]));});})(shen_tail_call(shen_get_fn_js(js_tail_call_ret), V942)))
;});})("(function ~A(~A) {return (~A == undefined) ? ~A : ~A;})"))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "lambda"])))
;});})(shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V941)))
;});});
}
js_emit_lambda;

function js_emit_trap_error(V943) {
  if (V943 == undefined) return js_emit_trap_error;
  return (function lambda1337(V944) {return (V944 == undefined) ? lambda1337 : new Shen_tco_obj(function() {return (function lambda1336(V945) {return (V945 == undefined) ? lambda1336 : new Shen_tco_obj(function() {return (function lambda1335(V946) {return (V946 == undefined) ? lambda1335 : new Shen_tco_obj(function() {return (function lambda1334(V947) {return (V947 == undefined) ? lambda1334 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V947);})) ? ((function(Evar) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return ((function(EX) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "trap_error_js(~A, ~A)")([shen_tuple, S, [shen_tuple, EX, []]]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "function(~A) {return ~A;}"), [shen_tuple, Evar, [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V945), [shen_type_cons, V944, V946]), false), []]])))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "function() {return ~A;}"), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V943), V946), false), []])))
;});})(shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V944)))
 : ((shen_tail_call(function() {return shen_equal$question$_js(true, V947);})) ? (shen_get_fn_js(js_tail_call_ret)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_trap_error), V943), V944), V945), V946), false))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_trap_error"]))));});});});});});});});});
}
js_emit_trap_error;

function js_emit_func_ret(V948) {
  if (V948 == undefined) return js_emit_func_ret;
  return (function lambda1341(V949) {return (V949 == undefined) ? lambda1341 : new Shen_tco_obj(function() {return (function lambda1340(V950) {return (V950 == undefined) ? lambda1340 : new Shen_tco_obj(function() {return (function lambda1339(V951) {return (V951 == undefined) ? lambda1339 : new Shen_tco_obj(function() {return ((function(Args) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V948), V950), false), Args)(V951));});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1338(V949) {return (V949 == undefined) ? lambda1338 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V949), V950)(false));});})), V949)))
;});});});});});});
}
js_emit_func_ret;

function js_emit_empty(V952) {
  if (V952 == undefined) return js_emit_empty;
  return (function lambda1342(V953) {return (V953 == undefined) ? lambda1342 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_func_ret), [shen_type_symbol, "shen_empty$question$_js"]), [shen_type_cons, V952, []]), V953)(true));});});
}
js_emit_empty;

function js_predicate_op(V1000) {
  if (V1000 == undefined) return js_predicate_op;
  return (function lambda1345(V1001) {return (V1001 == undefined) ? lambda1345 : new Shen_tco_obj(function() {return (function lambda1344(V1002) {return (V1002 == undefined) ? lambda1344 : new Shen_tco_obj(function() {return (function lambda1343(V1003) {return (V1003 == undefined) ? lambda1343 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number$question$"], V1000);}) && (typeof(V1002) == 'number'))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string$question$"], V1000);}) && (typeof(V1002) == 'string'))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);}) && shen_tail_call(function() {return shen_equal$question$_js(true, V1002);}))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);}) && shen_tail_call(function() {return shen_equal$question$_js(false, V1002);}))) ? true : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_boolean$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "(typeof(~A) == 'string')")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "(typeof(~A) == 'number')")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_type_symbol", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_type_cons", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tuple$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_tuple", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_vector$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "empty$question$"], V1000);})) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1001)(V1002)) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "absvector$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_absvector$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : shen_fail_obj)))))))))))));});});});});});});
}
js_predicate_op;

function js_math_op(V1028) {
  if (V1028 == undefined) return js_math_op;
  return (function lambda1348(V1029) {return (V1029 == undefined) ? lambda1348 : new Shen_tco_obj(function() {return (function lambda1347(V1030) {return (V1030 == undefined) ? lambda1347 : new Shen_tco_obj(function() {return (function lambda1346(V1031) {return (V1031 == undefined) ? lambda1346 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] + V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] - V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] * V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] / V1029[2][1]) : (((shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && shen_tail_call(shen_tail_call(shen_element$question$, V1028), [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "$slash$"], []]]]]))))) ? (shen_tail_call(shen_intmake_string, "(~A ~A ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1029[1]), V1030), false), [shen_tuple, V1028, [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1029[2][1]), V1030), false), []]]])) : shen_fail_obj)))));});});});});});});
}
js_math_op;

function js_equality_op(V1054) {
  if (V1054 == undefined) return js_equality_op;
  return (function lambda1350(V1055) {return (V1055 == undefined) ? lambda1350 : new Shen_tco_obj(function() {return (function lambda1349(V1056) {return (V1056 == undefined) ? lambda1349 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && ((typeof(V1054[1]) == 'number') && (typeof(V1054[2][1]) == 'number')))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && ((typeof(V1054[1]) == 'string') && (typeof(V1054[2][1]) == 'string')))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && (shen_boolean$question$_js(V1054[1]) && shen_boolean$question$_js(V1054[2][1])))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][1])) && (shen_empty$question$_js(V1054[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1054[1])(V1055)) : (((shen_is_type_js(V1054, shen_type_cons) && ((shen_empty$question$_js(V1054[1])) && (shen_is_type_js(V1054[2], shen_type_cons) && (shen_empty$question$_js(V1054[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1054[2][1])(V1055)) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V1056);}))))) ? (shen_tail_call(shen_intmake_string, "~A(~A, ~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_equal$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1054[1]), V1055), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1054[2][1]), V1055), false), []]]])) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V1056);}))))) ? (shen_get_fn_js(js_tail_call)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_equality_op), V1054), V1055), true))) : shen_fail_obj)))))));});});});});
}
js_equality_op;

function js_order_op(V1074) {
  if (V1074 == undefined) return js_order_op;
  return (function lambda1353(V1075) {return (V1075 == undefined) ? lambda1353 : new Shen_tco_obj(function() {return (function lambda1352(V1076) {return (V1076 == undefined) ? lambda1352 : new Shen_tco_obj(function() {return (function lambda1351(V1077) {return (V1077 == undefined) ? lambda1351 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1075, shen_type_cons) && (shen_is_type_js(V1075[2], shen_type_cons) && ((shen_empty$question$_js(V1075[2][2])) && shen_tail_call(shen_tail_call(shen_element$question$, V1074), [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], []]]]]))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(~A ~A ~A)")([shen_tuple, X, [shen_tuple, V1074, [shen_tuple, Y, []]]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1075[2][1]), V1076), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1075[1]), V1076), false)))
 : shen_fail_obj);});});});});});});
}
js_order_op;

function js_logic_op(V1116) {
  if (V1116 == undefined) return js_logic_op;
  return (function lambda1356(V1117) {return (V1117 == undefined) ? lambda1356 : new Shen_tco_obj(function() {return (function lambda1355(V1118) {return (V1118 == undefined) ? lambda1355 : new Shen_tco_obj(function() {return (function lambda1354(V1119) {return (V1119 == undefined) ? lambda1354 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(false, V1117[1]);}) && (shen_empty$question$_js(V1117[2])))))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1117[1]);}) && (shen_empty$question$_js(V1117[2])))))) ? false : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_empty$question$_js(V1117[2]))))) ? (shen_tail_call(shen_intmake_string, "(!~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(false, V1117[1]);}) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2]))))))) ? false : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1117[1]);}) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2]))))))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A && ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[2][1]), V1118), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A || ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[2][1]), V1118), false), []]])) : shen_fail_obj)))))));});});});});});});
}
js_logic_op;

function js_emit_set(V1120) {
  if (V1120 == undefined) return js_emit_set;
  return (function lambda1358(V1121) {return (V1121 == undefined) ? lambda1358 : new Shen_tco_obj(function() {return (function lambda1357(V1122) {return (V1122 == undefined) ? lambda1357 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(shen_globals[~A[1]] = ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1120), V1122), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1121), V1122), false), []]]));});});});});
}
js_emit_set;

function js_emit_freeze(V1123) {
  if (V1123 == undefined) return js_emit_freeze;
  return (function lambda1359(V1124) {return (V1124 == undefined) ? lambda1359 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(function () {return ~A;})")([shen_tuple, shen_tail_call(shen_get_fn_js(js_tail_call_ret), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1123), V1124), true)), []]));});});
}
js_emit_freeze;

function js_emit_thaw(V1125) {
  if (V1125 == undefined) return js_emit_thaw;
  return (function lambda1361(V1126) {return (V1126 == undefined) ? lambda1361 : new Shen_tco_obj(function() {return (function lambda1360(V1127) {return (V1127 == undefined) ? lambda1360 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V1127);})) ? (shen_tail_call(shen_intmake_string, "shen_tail_call(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1125), V1126), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V1127);})) ? (shen_tail_call(shen_intmake_string, "(~A())")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1125), V1126), false), []])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_thaw"]))));});});});});
}
js_emit_thaw;

function js_basic_op(V1171) {
  if (V1171 == undefined) return js_basic_op;
  return (function lambda1364(V1172) {return (V1172 == undefined) ? lambda1364 : new Shen_tco_obj(function() {return (function lambda1363(V1173) {return (V1173 == undefined) ? lambda1363 : new Shen_tco_obj(function() {return (function lambda1362(V1174) {return (V1174 == undefined) ? lambda1362 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("true", V1172[1]);}) && (shen_empty$question$_js(V1172[2])))))) ? "true" : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("false", V1172[1]);}) && (shen_empty$question$_js(V1172[2])))))) ? "false" : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && ((shen_empty$question$_js(V1172[2])) && (typeof(V1172[1]) == 'string'))))) ? (shen_tail_call(shen_intmake_string, "[shen_type_symbol, ~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_esc_obj), shen_tail_call(shen_get_fn_js(js_str_js_from_shen), V1172[1])), V1173), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "shen_intern_js(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "[shen_type_cons, ~A, ~A]")([shen_tuple, X, [shen_tuple, Y, []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false)))
 : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "[shen_tuple, ~A, ~A]")([shen_tuple, X, [shen_tuple, Y, []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false)))
 : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_set), V1172[1]), V1172[2][1])(V1173)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "thaw"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_thaw), V1172[1]), V1173)(V1174)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173)(true)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "hd"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "~A[1]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tl"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "~A[2]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cn"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A + ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "pos"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "~A[~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "address_$gt$"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_is_type_js(V1172[2][2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "shen_absvector_set_js(~A, ~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][2][1]), V1173), false), []]]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_address"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "shen_absvector_ref_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : shen_fail_obj)))))))))))))));});});});});});});
}
js_basic_op;

function js_emit_do(V1175) {
  if (V1175 == undefined) return js_emit_do;
  return (function lambda1368(V1176) {return (V1176 == undefined) ? lambda1368 : new Shen_tco_obj(function() {return (function lambda1367(V1177) {return (V1177 == undefined) ? lambda1367 : new Shen_tco_obj(function() {return (function lambda1366(V1178) {return (V1178 == undefined) ? lambda1366 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1175, shen_type_cons) && (shen_empty$question$_js(V1175[2])))) ? ((function(Do) {return new Shen_tco_obj(function() {return ((function(Sep) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(~A,~%  ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join), Do), Sep), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1175[1]), V1176), V1177), []]]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, ",~%  "), [])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1365(Y) {return (Y == undefined) ? lambda1365 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), Y), V1176)(false));});})), shen_tail_call(shen_reverse, V1178))))
 : ((shen_is_type_js(V1175, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_do), V1175[2]), V1176), V1177)([shen_type_cons, V1175[1], V1178])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_do"]))));});});});});});});
}
js_emit_do;

function js_std_op(V1199) {
  if (V1199 == undefined) return js_std_op;
  return (function lambda1371(V1200) {return (V1200 == undefined) ? lambda1371 : new Shen_tco_obj(function() {return (function lambda1370(V1201) {return (V1201 == undefined) ? lambda1370 : new Shen_tco_obj(function() {return (function lambda1369(V1202) {return (V1202 == undefined) ? lambda1369 : new Shen_tco_obj(function() {return ((function(Freeze) {return new Shen_tco_obj(function() {return (((shen_is_type_js(V1200, shen_type_cons) && (shen_empty$question$_js(V1200[2])))) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_predicate_op), V1199), V1200[1]), V1201), V1202)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Freeze) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1199);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_equality_op), V1200), V1201), V1202)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "trap_error"], V1199);}) && (shen_is_type_js(V1200, shen_type_cons) && (shen_is_type_js(V1200[2], shen_type_cons) && (shen_is_type_js(V1200[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V1200[2][1][1]);}) && (shen_is_type_js(V1200[2][1][2], shen_type_cons) && (shen_is_type_js(V1200[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1200[2][1][2][2][2])) && (shen_empty$question$_js(V1200[2][2]))))))))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_trap_error), V1200[1]), V1200[2][1][2][1]), V1200[2][1][2][2][1]), V1201)(V1202)) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_do"], V1199);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_do), V1200), V1201), V1202)([])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V1199);}) && (shen_empty$question$_js(V1200)))) ? "shen_fail_obj" : shen_fail_obj))) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_basic_op), V1199), V1200), V1201), V1202)))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_order_op), V1199), V1200), V1201), V1202)))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_logic_op), V1199), V1200), V1201), V1202)))
;});})))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_math_op), V1199), V1200), V1201), V1202)))
;});})))
;});});});});});});
}
js_std_op;

function js_func_arg(V1203) {
  if (V1203 == undefined) return js_func_arg;
  return (function lambda1372(V1204) {return (V1204 == undefined) ? lambda1372 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1204, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1204), V1203)(false)) : (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1204), V1203)(false)));});});
}
js_func_arg;

function js_from_kl_expr(V1225) {
  if (V1225 == undefined) return js_from_kl_expr;
  return (function lambda1374(V1226) {return (V1226 == undefined) ? lambda1374 : new Shen_tco_obj(function() {return (function lambda1373(V1227) {return (V1227 == undefined) ? lambda1373 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1225, shen_fail_obj);})) ? "shen_fail_obj" : (((shen_tail_call(function() {return shen_equal$question$_js(true, V1225);}) && (!shen_tail_call(shen_tail_call(shen_element$question$, true), V1226)))) ? "true" : (((shen_tail_call(function() {return shen_equal$question$_js(false, V1225);}) && (!shen_tail_call(shen_tail_call(shen_element$question$, false), V1226)))) ? "false" : ((shen_tail_call(shen_tail_call(shen_element$question$, V1225), V1226)) ? (shen_get_fn_js(js_sym_js_from_shen)(V1225)) : ((shen_is_type_js(V1225, shen_type_symbol)) ? (shen_tail_call(shen_intmake_string, "[shen_type_symbol, ~S]")([shen_tuple, shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V1225)), []])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && ((shen_empty$question$_js(V1225[2][2])) && (shen_tail_call(shen_tail_call(shen_element$question$, V1225[2][1]), V1226) && (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V1225[2][1])))))))) ? (shen_get_fn_js(js_sym_js_from_shen)(V1225[2][1])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_func_name), V1225[2][1])(V1226)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "[shen_type_cons, ~A, ~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][1]), V1226), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][2][1]), V1226), false), []]])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "type"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][1]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1225[2][1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][2][1]), [shen_type_cons, V1225[2][1], V1226]), true))) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_is_type_js(V1225[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_let), V1225[2][2][2][1]), [shen_type_cons, V1225[2][1], V1226]), [shen_type_cons, [shen_type_cons, V1225[2][1], V1225[2][2][1]], []])(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cond"], V1225[1]);}))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond), V1225[2]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_is_type_js(V1225[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond), [shen_type_cons, [shen_type_cons, V1225[2][1], [shen_type_cons, V1225[2][2][1], []]], [shen_type_cons, [shen_type_cons, true, V1225[2][2][2]], []]]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "freeze"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_freeze), V1225[2][1])(V1226)) : ((function(Freeze) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V1225, shen_type_cons)) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_std_op), V1225[1]), V1225[2]), V1226), V1227)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return (((shen_is_type_js(V1225, shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V1225[1]), V1226))) ? ((function(Args) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V1225[1]), V1226), true), Args)(V1227));});})(shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2])))
 : (((shen_is_type_js(V1225, shen_type_cons) && shen_is_type_js(V1225[1], shen_type_cons))) ? ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), F), V1226), false), shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2]))(V1227));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[1]), V1226), false)))
 : (((shen_is_type_js(V1225, shen_type_cons) && shen_is_type_js(V1225[1], shen_type_symbol))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V1225[1]), V1226), (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V1225[1]))), shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2]))(V1227)) : (shen_tail_call(shen_get_fn_js(js_esc_obj), V1225)(V1226)))));});})))
))))))))))))));});});});});
}
js_from_kl_expr;

function js_unwind_defun_lambda(V1228) {
  if (V1228 == undefined) return js_unwind_defun_lambda;
  return (function lambda1376(V1229) {return (V1229 == undefined) ? lambda1376 : new Shen_tco_obj(function() {return (function lambda1375(V1230) {return (V1230 == undefined) ? lambda1375 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1228, shen_type_cons) && (shen_empty$question$_js(V1228[2])))) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1228[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1229), [shen_type_cons, V1228[1], V1230]), true))) : ((shen_is_type_js(V1228, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1228[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_defun_lambda), V1228[2]), V1229), [shen_type_cons, V1228[1], V1230]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_unwind_defun_lambda"]))));});});});});
}
js_unwind_defun_lambda;

function js_emit_defun_1(V1231) {
  if (V1231 == undefined) return js_emit_defun_1;
  return (function lambda1378(V1232) {return (V1232 == undefined) ? lambda1378 : new Shen_tco_obj(function() {return (function lambda1377(V1233) {return (V1233 == undefined) ? lambda1377 : new Shen_tco_obj(function() {return ((function(S1) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, S)([shen_tuple, V1231, [shen_tuple, V1232, [shen_tuple, S1, [shen_tuple, V1233, [shen_tuple, V1231, []]]]]]));});})("function ~A(~A) {~%  ~A;~%  return ~A;~%}~%~A;~%"))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "if (~A == undefined) return ~A"), [shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V1232), [shen_tuple, V1231, []]])))
;});});});});
}
js_emit_defun_1;

function js_emit_defun(V1234) {
  if (V1234 == undefined) return js_emit_defun;
  return (function lambda1380(V1235) {return (V1235 == undefined) ? lambda1380 : new Shen_tco_obj(function() {return (function lambda1379(V1236) {return (V1236 == undefined) ? lambda1379 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1235))) ? (shen_tail_call(shen_intmake_string, "function ~A() {return ~A;}~%~A;~%")([shen_tuple, V1234, [shen_tuple, V1236, [shen_tuple, V1234, []]]])) : (((shen_is_type_js(V1235, shen_type_cons) && (shen_empty$question$_js(V1235[2])))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun_1), V1234), V1235[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1236), V1235), true))) : ((shen_is_type_js(V1235, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun_1), V1234), V1235[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_defun_lambda), V1235[2]), V1236), [shen_type_cons, V1235[1], []]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_defun"])))));});});});});
}
js_emit_defun;

function js_js_from_kl_toplevel(V1253) {
  if (V1253 == undefined) return js_js_from_kl_toplevel;
  return (function lambda1383(V1254) {return (V1254 == undefined) ? lambda1383 : new Shen_tco_obj(function() {return (function lambda1382(V1255) {return (V1255 == undefined) ? lambda1382 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_set), V1253[2][1]), V1253[2][2][1]), []), []])) : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && ((shen_empty$question$_js(V1253[2][2][2][2])) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1254);}) && shen_tail_call(shen_get_fn_js(js_js_int_func$question$), V1253[2][1]))))))))) ? "" : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && ((shen_empty$question$_js(V1253[2][2][1])) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2][2]))))))))) ? (shen_tail_call(shen_intmake_string, "function ~A() {return ~A;}~%~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), []), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1253[2][2][2][1]), []), true), [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), []), []]]])) : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun), shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), [])), V1253[2][2][1])(V1253[2][2][2][1])) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1255);})) ? (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1253), []), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V1255);})) ? ((function(T) {return new Shen_tco_obj(function() {return ((function(E) {return new Shen_tco_obj(function() {return ((function(Sep) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join), E), Sep), []]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, ";~%"), [])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1381(V1253) {return (V1253 == undefined) ? lambda1381 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_from_kl_toplevel), V1253), V1254)(false));});})), T)))
;});})(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel), V1253)))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_from_kl_toplevel"]))))))));});});});});
}
js_js_from_kl_toplevel;

function js_collect_defuns(V1256) {
  if (V1256 == undefined) return js_collect_defuns;
  return (function lambda1385(V1257) {return (V1257 == undefined) ? lambda1385 : new Shen_tco_obj(function() {return (function lambda1384(V1258) {return (V1258 == undefined) ? lambda1384 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1256))) ? [shen_tuple, shen_tail_call(shen_reverse, V1257), V1258] : ((shen_is_type_js(V1256, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_collect_defuns), V1256[2]), [shen_type_cons, shen_tail_call(shen_fst, X), V1257])(shen_tail_call(shen_snd, X)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel_aux), V1256[1]), V1258)))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_collect_defuns"]))));});});});});
}
js_collect_defuns;

function js_defun_to_toplevel_aux(V1259) {
  if (V1259 == undefined) return js_defun_to_toplevel_aux;
  return (function lambda1386(V1260) {return (V1260 == undefined) ? lambda1386 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1259, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1259[1]);}) && (shen_is_type_js(V1259[2], shen_type_cons) && (shen_is_type_js(V1259[2][2], shen_type_cons) && (shen_is_type_js(V1259[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1259[2][2][2][2])))))))) ? [shen_tuple, V1259[2][1], [shen_type_cons, V1259, V1260]] : ((shen_is_type_js(V1259, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_collect_defuns), V1259), [])(V1260)) : [shen_tuple, V1259, V1260]));});});
}
js_defun_to_toplevel_aux;

function js_defun_to_toplevel(V1261) {
  if (V1261 == undefined) return js_defun_to_toplevel;
  return ((function(R) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, shen_tail_call(shen_reverse, shen_tail_call(shen_snd, R)))([shen_type_cons, shen_tail_call(shen_fst, R), []]));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel_aux), V1261), [])))
;
}
js_defun_to_toplevel;

(shen_globals[[shen_type_symbol, "js_js_skip_internals"][1]] = true);

function js_from_kl(V1262) {
  if (V1262 == undefined) return js_from_kl;
  return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_from_kl_toplevel), V1262), shen_tail_call(shen_value, [shen_type_symbol, "js_js_skip_internals"]))(true));
}
js_from_kl;

function js_js_from_kl_all(V1263) {
  if (V1263 == undefined) return js_js_from_kl_all;
  return (function lambda1387(V1264) {return (V1264 == undefined) ? lambda1387 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1263))) ? V1264 : ((shen_is_type_js(V1263, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(js_js_from_kl_all), V1263[2])(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~%"), [shen_tuple, V1264, [shen_tuple, shen_tail_call(shen_get_fn_js(js_from_kl), V1263[1]), []]]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_from_kl_all"]))));});});
}
js_js_from_kl_all;

function js_js_write_string(V1265) {
  if (V1265 == undefined) return js_js_write_string;
  return (function lambda1389(V1266) {return (V1266 == undefined) ? lambda1389 : new Shen_tco_obj(function() {return (function lambda1388(V1267) {return (V1267 == undefined) ? lambda1388 : new Shen_tco_obj(function() {return new Shen_tco_obj(function() {return trap_error_js(function() {return (shen_tail_call(shen_tail_call(shen_pr, V1265[V1266]), V1267),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), V1265), (V1266 + 1)), V1267));}, function(E) {return true;});});});});});});
}
js_js_write_string;

function js_js_dump_exprs_to_file(V1270) {
  if (V1270 == undefined) return js_js_dump_exprs_to_file;
  return (function lambda1390(V1271) {return (V1271 == undefined) ? lambda1390 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1270))) ? true : ((shen_is_type_js(V1270, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), shen_tail_call(shen_get_fn_js(js_from_kl), V1270[1])), 0), V1271),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), shen_tail_call(shen_tail_call(shen_intmake_string, "~%"), [])), 0), V1271),
  (shen_tail_call(shen_get_fn_js(js_js_dump_exprs_to_file), V1270[2])(V1271)))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_dump_exprs_to_file"]))));});});
}
js_js_dump_exprs_to_file;

function js_dump_to_file(V1272) {
  if (V1272 == undefined) return js_dump_to_file;
  return (function lambda1391(V1273) {return (V1273 == undefined) ? lambda1391 : new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return ((function(R) {return new Shen_tco_obj(function() {return ((function(R2) {return new Shen_tco_obj(function() {return true;});})(shen_tail_call(shen_close, F)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_dump_exprs_to_file), V1272), F)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V1273), [shen_type_symbol, "out"])))
;});});
}
js_dump_to_file;

function js_fix_eval(V1278) {
  if (V1278 == undefined) return js_fix_eval;
  return (function lambda1392(V1279) {return (V1279 == undefined) ? lambda1392 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1279, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V1279[1]);}) && shen_is_type_js(V1279[2], shen_type_cons)))) ? (shen_get_fn_js(shen_out)(V1279)) : ((shen_is_type_js(V1279, shen_type_cons)) ? (shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_fix_eval), V1278))(V1279)) : V1279));});});
}
js_fix_eval;

function js_js_dump_shen_file(V1280) {
  if (V1280 == undefined) return js_js_dump_shen_file;
  return (function lambda1393(V1281) {return (V1281 == undefined) ? lambda1393 : new Shen_tco_obj(function() {return ((function(Kl) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_dump_to_file), Kl)(V1281));});})(shen_tail_call(shen_tail_call(shen_map, shen_out), shen_tail_call(shen_read_file, V1280))))
;});});
}
js_js_dump_shen_file;

