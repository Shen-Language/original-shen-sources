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

function shen_yacc(V293) {
  if (V293 == undefined) return shen_yacc;
  return (((shen_is_type_js(V293, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V293[1]);}) && shen_is_type_js(V293[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V293[2][1])(V293[2][2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_yacc"])));
}
shen_yacc;

function shen_yacc_$gt$shen(V294) {
  if (V294 == undefined) return shen_yacc_$gt$shen;
  return (function lambda1790(V295) {return (V295 == undefined) ? lambda1790 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V294, shen_tail_call(shen_get_fn_js(shen_yacc$_cases), shen_tail_call(shen_tail_call(shen_map, (function lambda1789(V296) {return (V296 == undefined) ? lambda1789 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cc$_body)(V296));});})), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V295), [])))]];});});
}
shen_yacc_$gt$shen;

function shen_yacc$_cases(V297) {
  if (V297 == undefined) return shen_yacc$_cases;
  return (shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1791(Case) {return (Case == undefined) ? lambda1791 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "Stream"], [shen_type_cons, [shen_type_symbol, "$lt$_"], [shen_type_cons, Case, []]]];});})), V297))([shen_type_cons, [shen_type_symbol, "$_"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]]));
}
shen_yacc$_cases;

function shen_first$_n(V302) {
  if (V302 == undefined) return shen_first$_n;
  return (function lambda1792(V303) {return (V303 == undefined) ? lambda1792 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V302);})) ? [] : (((shen_empty$question$_js(V303))) ? [] : ((shen_is_type_js(V303, shen_type_cons)) ? [shen_type_cons, V303[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_first$_n), (V302 - 1)), V303[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_first$_n"])))));});});
}
shen_first$_n;

function shen_split$_cc$_rules(V304) {
  if (V304 == undefined) return shen_split$_cc$_rules;
  return (function lambda1793(V305) {return (V305 == undefined) ? lambda1793 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V304)) && (shen_empty$question$_js(V305)))) ? [] : (((shen_empty$question$_js(V304))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V305)), []), []] : (((shen_is_type_js(V304, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$sc$"], V304[1]);}))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V305)), []), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V304[2]), [])] : ((shen_is_type_js(V304, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V304[2])([shen_type_cons, V304[1], V305])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rules"]))))));});});
}
shen_split$_cc$_rules;

function shen_split$_cc$_rule(V306) {
  if (V306 == undefined) return shen_split$_cc$_rule;
  return (function lambda1795(V307) {return (V307 == undefined) ? lambda1795 : new Shen_tco_obj(function() {return (((shen_is_type_js(V306, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V306[1]);}) && (shen_is_type_js(V306[2], shen_type_cons) && (shen_empty$question$_js(V306[2][2])))))) ? [shen_type_cons, shen_tail_call(shen_reverse, V307), V306[2]] : (((shen_is_type_js(V306, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V306[1]);}))) ? [shen_type_cons, shen_tail_call(shen_reverse, V307), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V306[2]), []]] : (((shen_empty$question$_js(V306))) ? (shen_tail_call(shen_tail_call(shen_intoutput, "warning: "), []),
  (shen_tail_call(shen_tail_call(shen_map, (function lambda1794(X) {return (X == undefined) ? lambda1794 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~A ")([shen_tuple, X, []]));});})), shen_tail_call(shen_reverse, V307)),
  (shen_tail_call(shen_tail_call(shen_intoutput, "has no semantics.~%"), []),
  (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), [shen_type_cons, [shen_type_symbol, "$colon$$eq$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), shen_tail_call(shen_reverse, V307)), []]])(V307))))) : ((shen_is_type_js(V306, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), V306[2])([shen_type_cons, V306[1], V307])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rule"]))))));});});
}
shen_split$_cc$_rule;

function shen_default$_semantics(V308) {
  if (V308 == undefined) return shen_default$_semantics;
  return (((shen_empty$question$_js(V308))) ? [] : (((shen_is_type_js(V308, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V308[1]))) ? ((function(PS) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V308[2]))) ? PS : [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, PS, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V308[2]), []]]]);});})([shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V308[1]), []]]))
 : ((shen_is_type_js(V308, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, V308[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V308[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_default$_semantics"])))));
}
shen_default$_semantics;

function shen_cc$_body(V309) {
  if (V309 == undefined) return shen_cc$_body;
  return (((shen_is_type_js(V309, shen_type_cons) && (shen_is_type_js(V309[2], shen_type_cons) && (shen_empty$question$_js(V309[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V309[1]), [shen_type_symbol, "Stream"])(V309[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cc$_body"])));
}
shen_cc$_body;

function shen_syntax(V310) {
  if (V310 == undefined) return shen_syntax;
  return (function lambda1797(V311) {return (V311 == undefined) ? lambda1797 : new Shen_tco_obj(function() {return (function lambda1796(V312) {return (V312 == undefined) ? lambda1796 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V310))) ? [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V311, []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_semantics), V312), []]]] : ((shen_is_type_js(V310, shen_type_cons)) ? ((shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_recursive$_descent), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_terminal$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_check$_stream), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_jump$_stream$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_jump$_stream), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_list$_stream$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_list$_stream), shen_tail_call(shen_get_fn_js(shen_decons), V310[1])), V310[2]), V311)(V312)) : (shen_tail_call(shen_interror, "~A is not legal syntax~%")([shen_tuple, V310[1], []])))))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_syntax"]))));});});});});
}
shen_syntax;

function shen_list$_stream$question$(V321) {
  if (V321 == undefined) return shen_list$_stream$question$;
  return ((shen_is_type_js(V321, shen_type_cons)) ? true : false);
}
shen_list$_stream$question$;

function shen_decons(V322) {
  if (V322 == undefined) return shen_decons;
  return (((shen_is_type_js(V322, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V322[1]);}) && (shen_is_type_js(V322[2], shen_type_cons) && (shen_is_type_js(V322[2][2], shen_type_cons) && (shen_empty$question$_js(V322[2][2][2]))))))) ? [shen_type_cons, V322[2][1], shen_tail_call(shen_get_fn_js(shen_decons), V322[2][2][1])] : V322);
}
shen_decons;

function shen_list$_stream(V323) {
  if (V323 == undefined) return shen_list$_stream;
  return (function lambda1800(V324) {return (V324 == undefined) ? lambda1800 : new Shen_tco_obj(function() {return (function lambda1799(V325) {return (V325 == undefined) ? lambda1799 : new Shen_tco_obj(function() {return (function lambda1798(V326) {return (V326 == undefined) ? lambda1798 : new Shen_tco_obj(function() {return ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})([shen_type_cons, [shen_type_symbol, "shen_snd_or_fail"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V323), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V325, []]], []]]]), [shen_type_cons, [shen_type_symbol, "shen_leave$excl$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V324), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V325, []]], []]]]), V326), []]]), []]]))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], []]], []]]]))
;});});});});});});
}
shen_list$_stream;

function shen_snd_or_fail(V333) {
  if (V333 == undefined) return shen_snd_or_fail;
  return ((shen_is_type_js(V333, shen_tuple)) ? (shen_snd(V333)) : shen_fail_obj);
}
shen_snd_or_fail;

function shen_grammar$_symbol$question$(V334) {
  if (V334 == undefined) return shen_grammar$_symbol$question$;
  return (shen_is_type_js(V334, shen_type_symbol) && shen_tail_call((function(Cs) {return new Shen_tco_obj(function() {return (shen_tail_call(function() {return shen_equal$question$_js(Cs[1], "<");}) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_reverse, Cs)[1], ">");}));});}), shen_tail_call(shen_explode, V334))
);
}
shen_grammar$_symbol$question$;

function shen_recursive$_descent(V335) {
  if (V335 == undefined) return shen_recursive$_descent;
  return (function lambda1802(V336) {return (V336 == undefined) ? lambda1802 : new Shen_tco_obj(function() {return (function lambda1801(V337) {return (V337 == undefined) ? lambda1801 : new Shen_tco_obj(function() {return ((shen_is_type_js(V335, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1]), [shen_type_cons, Test, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1]), []]]], []]], [shen_type_cons, Action, [shen_type_cons, Else, []]]]], []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V335[2]), shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1])), V337)))
;});})([shen_type_cons, V335[1], [shen_type_cons, V336, []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursive$_descent"])));});});});});
}
shen_recursive$_descent;

function shen_terminal$question$(V346) {
  if (V346 == undefined) return shen_terminal$question$;
  return ((shen_is_type_js(V346, shen_type_cons)) ? false : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V346);})) ? false : true));
}
shen_terminal$question$;

function shen_jump$_stream$question$(V351) {
  if (V351 == undefined) return shen_jump$_stream$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V351);})) ? true : false);
}
shen_jump$_stream$question$;

function shen_check$_stream(V352) {
  if (V352 == undefined) return shen_check$_stream;
  return (function lambda1804(V353) {return (V353 == undefined) ? lambda1804 : new Shen_tco_obj(function() {return (function lambda1803(V354) {return (V354 == undefined) ? lambda1803 : new Shen_tco_obj(function() {return ((shen_is_type_js(V352, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V352[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V353, []]], []]]]), V354)))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V352[1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], []]]], []]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_check$_stream"])));});});});});
}
shen_check$_stream;

function shen_reassemble(V356) {
  if (V356 == undefined) return shen_reassemble;
  return (function lambda1805(V357) {return (V357 == undefined) ? lambda1805 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V357, shen_fail_obj);})) ? V357 : [shen_tuple, V356, V357]);});});
}
shen_reassemble;

function shen_jump$_stream(V358) {
  if (V358 == undefined) return shen_jump$_stream;
  return (function lambda1807(V359) {return (V359 == undefined) ? lambda1807 : new Shen_tco_obj(function() {return (function lambda1806(V360) {return (V360 == undefined) ? lambda1806 : new Shen_tco_obj(function() {return ((shen_is_type_js(V358, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V358[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V359, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V359, []]], []]]]), V360)))
;});})([shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V359, []]], []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_jump$_stream"])));});});});});
}
shen_jump$_stream;

function shen_semantics(V361) {
  if (V361 == undefined) return shen_semantics;
  return (((shen_is_type_js(V361, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_leave$excl$"], V361[1]);}) && (shen_is_type_js(V361[2], shen_type_cons) && (shen_empty$question$_js(V361[2][2])))))) ? V361[2][1] : (((shen_empty$question$_js(V361))) ? [] : ((shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V361)) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V361), []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_o_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_s_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_is_type_js(V361, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1808(V362) {return (V362 == undefined) ? lambda1808 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_semantics)(V362));});}))(V361)) : V361)))))));
}
shen_semantics;

