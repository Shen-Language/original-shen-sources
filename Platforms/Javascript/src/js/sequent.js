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

function shen_datatype_error(V1502) {
  if (V1502 == undefined) return shen_datatype_error;
  return (shen_tail_call(shen_interror, "datatype syntax error here:~%~% ~A~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V1502), []]));
}
shen_datatype_error;

function shen_$lt$datatype_rules$gt$(V1503) {
  if (V1503 == undefined) return shen_$lt$datatype_rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1503))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$datatype_rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$datatype_rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$datatype_rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$datatype_rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$datatype_rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rules$gt$), Parse$_$lt$datatype_rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rule$gt$), V1503))
))
;
}
shen_$lt$datatype_rules$gt$;

function shen_$lt$datatype_rule$gt$(V1504) {
  if (V1504 == undefined) return shen_$lt$datatype_rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$doubleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$doubleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_double"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$doubleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$doubleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V1504))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$singleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$singleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$singleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$singleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V1504))
))
;
}
shen_$lt$datatype_rule$gt$;

function shen_$lt$side_conditions$gt$(V1505) {
  if (V1505 == undefined) return shen_$lt$side_conditions$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1505))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_condition$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_condition$gt$);}))) ? shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$side_conditions$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_condition$gt$), shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), Parse$_$lt$side_condition$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_condition$gt$), V1505))
))
;
}
shen_$lt$side_conditions$gt$;

function shen_$lt$side_condition$gt$(V1506) {
  if (V1506 == undefined) return shen_$lt$side_condition$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1506), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], shen_tail_call(shen_fst, V1506)[1]);}))) ? shen_tail_call((function(Parse$_$lt$variable$question$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$variable$question$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$variable$question$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), Parse$_$lt$variable$question$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$variable$question$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1506)[2]), shen_tail_call(shen_snd, V1506))))
 : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1506), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], shen_tail_call(shen_fst, V1506)[1]);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1506)[2]), shen_tail_call(shen_snd, V1506))))
 : shen_fail_obj)))
;
}
shen_$lt$side_condition$gt$;

function shen_$lt$variable$question$$gt$(V1507) {
  if (V1507 == undefined) return shen_$lt$variable$question$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1507), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1507)[2]), shen_tail_call(shen_snd, V1507)))), (((!shen_tail_call(shen_variable$question$, shen_tail_call(shen_fst, V1507)[1]))) ? shen_fail_obj : shen_tail_call(shen_fst, V1507)[1])) : shen_fail_obj)))
;
}
shen_$lt$variable$question$$gt$;

function shen_$lt$expr$gt$(V1508) {
  if (V1508 == undefined) return shen_$lt$expr$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1508), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1508)[2]), shen_tail_call(shen_snd, V1508)))), (((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V1508)[1]), [shen_type_cons, [shen_type_symbol, "$gt$$gt$"], [shen_type_cons, [shen_type_symbol, "$sc$"], []]]) || (shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V1508)[1]) || shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V1508)[1])))) ? shen_fail_obj : shen_tail_call(shen_get_fn_js(shen_remove_bar), shen_tail_call(shen_fst, V1508)[1]))) : shen_fail_obj)))
;
}
shen_$lt$expr$gt$;

function shen_remove_bar(V1509) {
  if (V1509 == undefined) return shen_remove_bar;
  return (((shen_is_type_js(V1509, shen_type_cons) && (shen_is_type_js(V1509[2], shen_type_cons) && (shen_is_type_js(V1509[2][2], shen_type_cons) && ((shen_empty$question$_js(V1509[2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V1509[2][1], [shen_type_symbol, "bar$excl$"]);})))))) ? [shen_type_cons, V1509[1], V1509[2][2][1]] : ((shen_is_type_js(V1509, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove_bar), V1509[1]), shen_tail_call(shen_get_fn_js(shen_remove_bar), V1509[2])] : V1509));
}
shen_remove_bar;

function shen_$lt$premises$gt$(V1510) {
  if (V1510 == undefined) return shen_$lt$premises$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1510))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$premise$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premise$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$premises$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premise$gt$), shen_tail_call(shen_snd, Parse$_$lt$premises$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$semicolon_symbol$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$premise$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premise$gt$), V1510))
))
;
}
shen_$lt$premises$gt$;

function shen_$lt$semicolon_symbol$gt$(V1511) {
  if (V1511 == undefined) return shen_$lt$semicolon_symbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1511), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1511)[2]), shen_tail_call(shen_snd, V1511)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1511)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$semicolon_symbol$gt$;

function shen_$lt$premise$gt$(V1512) {
  if (V1512 == undefined) return shen_$lt$premise$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1512))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V1512))
))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1512), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V1512)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1512)[2]), shen_tail_call(shen_snd, V1512)))), [shen_type_symbol, "$excl$"]) : shen_fail_obj)))
;
}
shen_$lt$premise$gt$;

function shen_$lt$conclusion$gt$(V1513) {
  if (V1513 == undefined) return shen_$lt$conclusion$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1513))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V1513))
))
;
}
shen_$lt$conclusion$gt$;

function shen_$lt$formulae$gt$(V1514) {
  if (V1514 == undefined) return shen_$lt$formulae$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1514))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1514))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formula$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_"], shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1514))
))
;
}
shen_$lt$formulae$gt$;

function shen_$lt$formula$gt$(V1515) {
  if (V1515 == undefined) return shen_$lt$formula$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1515))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$expr$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$type$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$type$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$type$gt$)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_snd, Parse$_$lt$type$gt$)), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$type$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1515))
))
;
}
shen_$lt$formula$gt$;

function shen_$lt$colonsymbol$gt$(V1516) {
  if (V1516 == undefined) return shen_$lt$colonsymbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1516), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1516)[2]), shen_tail_call(shen_snd, V1516)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1516)[1], [shen_type_symbol, "$sc$"]);})) ? shen_tail_call(shen_fst, V1516)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$colonsymbol$gt$;

function shen_$lt$type$gt$(V1517) {
  if (V1517 == undefined) return shen_$lt$type$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1517))
))
;
}
shen_$lt$type$gt$;

function shen_$lt$doubleunderline$gt$(V1518) {
  if (V1518 == undefined) return shen_$lt$doubleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1518), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1518)[2]), shen_tail_call(shen_snd, V1518)))), ((shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V1518)[1])) ? shen_tail_call(shen_fst, V1518)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$doubleunderline$gt$;

function shen_$lt$singleunderline$gt$(V1519) {
  if (V1519 == undefined) return shen_$lt$singleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1519), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1519)[2]), shen_tail_call(shen_snd, V1519)))), ((shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V1519)[1])) ? shen_tail_call(shen_fst, V1519)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$singleunderline$gt$;

function shen_singleunderline$question$(V1520) {
  if (V1520 == undefined) return shen_singleunderline$question$;
  return (shen_is_type_js(V1520, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_str, V1520)));
}
shen_singleunderline$question$;

function shen_sh$question$(V1521) {
  if (V1521 == undefined) return shen_sh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("_", V1521);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V1521[0], "_");}) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_tlstr, V1521))));
}
shen_sh$question$;

function shen_doubleunderline$question$(V1522) {
  if (V1522 == undefined) return shen_doubleunderline$question$;
  return (shen_is_type_js(V1522, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_str, V1522)));
}
shen_doubleunderline$question$;

function shen_dh$question$(V1523) {
  if (V1523 == undefined) return shen_dh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("=", V1523);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V1523[0], "=");}) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_tlstr, V1523))));
}
shen_dh$question$;

function shen_process_datatype(V1524) {
  if (V1524 == undefined) return shen_process_datatype;
  return (function lambda1564(V1525) {return (V1525 == undefined) ? lambda1564 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_remember_datatype)(shen_tail_call(shen_get_fn_js(shen_s_prolog), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1524), V1525))));});});
}
shen_process_datatype;

function shen_remember_datatype(V1530) {
  if (V1530 == undefined) return shen_remember_datatype;
  return ((shen_is_type_js(V1530, shen_type_cons)) ? ((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1530[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]))),
  ((shen_globals[[shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1530[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))),
  V1530[1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_remember_datatype"])));
}
shen_remember_datatype;

function shen_rules_$gt$horn_clauses(V1533) {
  if (V1533 == undefined) return shen_rules_$gt$horn_clauses;
  return (function lambda1565(V1534) {return (V1534 == undefined) ? lambda1565 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1534))) ? [] : (((shen_is_type_js(V1534, shen_type_cons) && (shen_is_type_js(V1534[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_single"], shen_tail_call(shen_fst, V1534[1]));})))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause), V1533), shen_tail_call(shen_snd, V1534[1])), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1533), V1534[2])] : (((shen_is_type_js(V1534, shen_type_cons) && (shen_is_type_js(V1534[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_double"], shen_tail_call(shen_fst, V1534[1]));})))) ? (shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1533)(shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_double_$gt$singles), shen_tail_call(shen_snd, V1534[1]))), V1534[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rules_$gt$horn_clauses"])))));});});
}
shen_rules_$gt$horn_clauses;

function shen_double_$gt$singles(V1535) {
  if (V1535 == undefined) return shen_double_$gt$singles;
  return [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_right_rule), V1535), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_left_rule), V1535), []]];
}
shen_double_$gt$singles;

function shen_right_rule(V1536) {
  if (V1536 == undefined) return shen_right_rule;
  return [shen_tuple, [shen_type_symbol, "shen_single"], V1536];
}
shen_right_rule;

function shen_left_rule(V1537) {
  if (V1537 == undefined) return shen_left_rule;
  return (((shen_is_type_js(V1537, shen_type_cons) && (shen_is_type_js(V1537[2], shen_type_cons) && (shen_is_type_js(V1537[2][2], shen_type_cons) && (shen_is_type_js(V1537[2][2][1], shen_tuple) && ((shen_empty$question$_js(shen_tail_call(shen_fst, V1537[2][2][1]))) && (shen_empty$question$_js(V1537[2][2][2])))))))) ? ((function(Q) {return new Shen_tco_obj(function() {return ((function(NewConclusion) {return new Shen_tco_obj(function() {return ((function(NewPremises) {return new Shen_tco_obj(function() {return [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, V1537[1], [shen_type_cons, NewPremises, [shen_type_cons, NewConclusion, []]]]];});})([shen_type_cons, [shen_tuple, shen_tail_call(shen_tail_call(shen_map, (function lambda1566(V1538) {return (V1538 == undefined) ? lambda1566 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_right_$gt$left)(V1538));});})), V1537[2][1]), Q], []]))
;});})([shen_tuple, [shen_type_cons, shen_tail_call(shen_snd, V1537[2][2][1]), []], Q]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "Qv"])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_left_rule"])));
}
shen_left_rule;

function shen_right_$gt$left(V1543) {
  if (V1543 == undefined) return shen_right_$gt$left;
  return (((shen_is_type_js(V1543, shen_tuple) && (shen_empty$question$_js(shen_tail_call(shen_fst, V1543))))) ? (shen_snd(V1543)) : (shen_tail_call(shen_interror, "syntax error with ==========~%")([])));
}
shen_right_$gt$left;

function shen_rule_$gt$horn_clause(V1544) {
  if (V1544 == undefined) return shen_rule_$gt$horn_clause;
  return (function lambda1567(V1545) {return (V1545 == undefined) ? lambda1567 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1545, shen_type_cons) && (shen_is_type_js(V1545[2], shen_type_cons) && (shen_is_type_js(V1545[2][2], shen_type_cons) && (shen_is_type_js(V1545[2][2][1], shen_tuple) && (shen_empty$question$_js(V1545[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_head), V1544), shen_tail_call(shen_snd, V1545[2][2][1])), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_body), V1545[1]), V1545[2][1]), shen_tail_call(shen_fst, V1545[2][2][1])), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rule_$gt$horn_clause"])));});});
}
shen_rule_$gt$horn_clause;

function shen_rule_$gt$horn_clause_head(V1546) {
  if (V1546 == undefined) return shen_rule_$gt$horn_clause_head;
  return (function lambda1568(V1547) {return (V1547 == undefined) ? lambda1568 : new Shen_tco_obj(function() {return [shen_type_cons, V1546, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V1547), [shen_type_cons, [shen_type_symbol, "Context"], []]]];});});
}
shen_rule_$gt$horn_clause_head;

function shen_mode_ify(V1548) {
  if (V1548 == undefined) return shen_mode_ify;
  return (((shen_is_type_js(V1548, shen_type_cons) && (shen_is_type_js(V1548[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V1548[2][1]);}) && (shen_is_type_js(V1548[2][2], shen_type_cons) && (shen_empty$question$_js(V1548[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, [shen_type_cons, V1548[1], [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1548[2][2][1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "_"], []]]] : V1548);
}
shen_mode_ify;

function shen_rule_$gt$horn_clause_body(V1549) {
  if (V1549 == undefined) return shen_rule_$gt$horn_clause_body;
  return (function lambda1573(V1550) {return (V1550 == undefined) ? lambda1573 : new Shen_tco_obj(function() {return (function lambda1572(V1551) {return (V1551 == undefined) ? lambda1572 : new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Predicates) {return new Shen_tco_obj(function() {return ((function(SearchLiterals) {return new Shen_tco_obj(function() {return ((function(SearchClauses) {return new Shen_tco_obj(function() {return ((function(SideLiterals) {return new Shen_tco_obj(function() {return ((function(PremissLiterals) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, SearchLiterals)(shen_tail_call(shen_tail_call(shen_append, SideLiterals), PremissLiterals)));});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1571(X) {return (X == undefined) ? lambda1571 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_construct_premiss_literal), X)((shen_empty$question$_js(V1551))));});})), V1550)))
;});})(shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1549)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), Predicates), V1551), Variables)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_literals), Predicates), Variables), [shen_type_symbol, "Context"]), [shen_type_symbol, "Context1"])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1570(X) {return (X == undefined) ? lambda1570 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "shen_cl"]));});})), V1551)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1569(V1552) {return (V1552 == undefined) ? lambda1569 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_extract$_vars)(V1552));});})), V1551)))
;});});});});
}
shen_rule_$gt$horn_clause_body;

function shen_construct_search_literals(V1557) {
  if (V1557 == undefined) return shen_construct_search_literals;
  return (function lambda1576(V1558) {return (V1558 == undefined) ? lambda1576 : new Shen_tco_obj(function() {return (function lambda1575(V1559) {return (V1559 == undefined) ? lambda1575 : new Shen_tco_obj(function() {return (function lambda1574(V1560) {return (V1560 == undefined) ? lambda1574 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1557)) && (shen_empty$question$_js(V1558)))) ? [] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V1557), V1558), V1559)(V1560)));});});});});});});
}
shen_construct_search_literals;

function shen_csl_help(V1563) {
  if (V1563 == undefined) return shen_csl_help;
  return (function lambda1579(V1564) {return (V1564 == undefined) ? lambda1579 : new Shen_tco_obj(function() {return (function lambda1578(V1565) {return (V1565 == undefined) ? lambda1578 : new Shen_tco_obj(function() {return (function lambda1577(V1566) {return (V1566 == undefined) ? lambda1577 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1563)) && (shen_empty$question$_js(V1564)))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, [shen_type_symbol, "ContextOut"], [shen_type_cons, V1565, []]]], []] : (((shen_is_type_js(V1563, shen_type_cons) && shen_is_type_js(V1564, shen_type_cons))) ? [shen_type_cons, [shen_type_cons, V1563[1], [shen_type_cons, V1565, [shen_type_cons, V1566, V1564[1]]]], shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V1563[2]), V1564[2]), V1566), shen_tail_call(shen_gensym, [shen_type_symbol, "Context"]))] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_csl_help"]))));});});});});});});
}
shen_csl_help;

function shen_construct_search_clauses(V1567) {
  if (V1567 == undefined) return shen_construct_search_clauses;
  return (function lambda1581(V1568) {return (V1568 == undefined) ? lambda1581 : new Shen_tco_obj(function() {return (function lambda1580(V1569) {return (V1569 == undefined) ? lambda1580 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1567)) && ((shen_empty$question$_js(V1568)) && (shen_empty$question$_js(V1569))))) ? [shen_type_symbol, "shen_skip"] : (((shen_is_type_js(V1567, shen_type_cons) && (shen_is_type_js(V1568, shen_type_cons) && shen_is_type_js(V1569, shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clause), V1567[1]), V1568[1]), V1569[1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), V1567[2]), V1568[2])(V1569[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_search_clauses"]))));});});});});
}
shen_construct_search_clauses;

function shen_construct_search_clause(V1570) {
  if (V1570 == undefined) return shen_construct_search_clause;
  return (function lambda1583(V1571) {return (V1571 == undefined) ? lambda1583 : new Shen_tco_obj(function() {return (function lambda1582(V1572) {return (V1572 == undefined) ? lambda1582 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog)([shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_base_search_clause), V1570), V1571), V1572), [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_recursive_search_clause), V1570), V1571), V1572), []]]));});});});});
}
shen_construct_search_clause;

function shen_construct_base_search_clause(V1573) {
  if (V1573 == undefined) return shen_construct_base_search_clause;
  return (function lambda1585(V1574) {return (V1574 == undefined) ? lambda1585 : new Shen_tco_obj(function() {return (function lambda1584(V1575) {return (V1575 == undefined) ? lambda1584 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V1573, [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V1574), [shen_type_symbol, "In"]], [shen_type_cons, [shen_type_symbol, "In"], V1575]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [], []]]];});});});});
}
shen_construct_base_search_clause;

function shen_construct_recursive_search_clause(V1576) {
  if (V1576 == undefined) return shen_construct_recursive_search_clause;
  return (function lambda1587(V1577) {return (V1577 == undefined) ? lambda1587 : new Shen_tco_obj(function() {return (function lambda1586(V1578) {return (V1578 == undefined) ? lambda1586 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V1576, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Assumptions"]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Out"]], V1578]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, V1576, [shen_type_cons, [shen_type_symbol, "Assumptions"], [shen_type_cons, [shen_type_symbol, "Out"], V1578]]], []], []]]];});});});});
}
shen_construct_recursive_search_clause;

function shen_construct_side_literals(V1583) {
  if (V1583 == undefined) return shen_construct_side_literals;
  return (((shen_empty$question$_js(V1583))) ? [] : (((shen_is_type_js(V1583, shen_type_cons) && (shen_is_type_js(V1583[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1583[1][1]);}) && (shen_is_type_js(V1583[1][2], shen_type_cons) && (shen_empty$question$_js(V1583[1][2][2]))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "when"], V1583[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1583[2])] : (((shen_is_type_js(V1583, shen_type_cons) && (shen_is_type_js(V1583[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1583[1][1]);}) && (shen_is_type_js(V1583[1][2], shen_type_cons) && (shen_is_type_js(V1583[1][2][2], shen_type_cons) && (shen_empty$question$_js(V1583[1][2][2][2])))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "is"], V1583[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1583[2])] : ((shen_is_type_js(V1583, shen_type_cons)) ? (shen_get_fn_js(shen_construct_side_literals)(V1583[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_side_literals"]))))));
}
shen_construct_side_literals;

function shen_construct_premiss_literal(V1588) {
  if (V1588 == undefined) return shen_construct_premiss_literal;
  return (function lambda1588(V1589) {return (V1589 == undefined) ? lambda1588 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1588, shen_tuple)) ? [shen_type_cons, [shen_type_symbol, "shen_t$asterisk$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), shen_tail_call(shen_snd, V1588)), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V1589), shen_tail_call(shen_fst, V1588)), []]]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], V1588);})) ? [shen_type_cons, [shen_type_symbol, "$excl$"], []] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_premiss_literal"]))));});});
}
shen_construct_premiss_literal;

function shen_construct_context(V1590) {
  if (V1590 == undefined) return shen_construct_context;
  return (function lambda1589(V1591) {return (V1591 == undefined) ? lambda1589 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(true, V1590);}) && (shen_empty$question$_js(V1591)))) ? [shen_type_symbol, "Context"] : (((shen_tail_call(function() {return shen_equal$question$_js(false, V1590);}) && (shen_empty$question$_js(V1591)))) ? [shen_type_symbol, "ContextOut"] : ((shen_is_type_js(V1591, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1591[1]), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V1590), V1591[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_context"])))));});});
}
shen_construct_context;

function shen_recursive$_cons$_form(V1592) {
  if (V1592 == undefined) return shen_recursive$_cons$_form;
  return ((shen_is_type_js(V1592, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1592[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1592[2]), []]]] : V1592);
}
shen_recursive$_cons$_form;

function shen_preclude(V1593) {
  if (V1593 == undefined) return shen_preclude;
  return ((function(FilterDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V1593))))
;
}
shen_preclude;

function shen_include(V1594) {
  if (V1594 == undefined) return shen_include;
  return ((function(ValidTypes) {return new Shen_tco_obj(function() {return ((function(NewDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_union, ValidTypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])))))
;});})(shen_tail_call(shen_tail_call(shen_intersection, V1594), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))))
;
}
shen_include;

function shen_preclude_all_but(V1595) {
  if (V1595 == undefined) return shen_preclude_all_but;
  return (shen_preclude(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V1595)));
}
shen_preclude_all_but;

function shen_include_all_but(V1596) {
  if (V1596 == undefined) return shen_include_all_but;
  return (shen_include(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V1596)));
}
shen_include_all_but;

function shen_synonyms_help(V1601) {
  if (V1601 == undefined) return shen_synonyms_help;
  return (((shen_empty$question$_js(V1601))) ? [shen_type_symbol, "synonyms"] : (((shen_is_type_js(V1601, shen_type_cons) && shen_is_type_js(V1601[2], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pushnew), [shen_type_cons, V1601[1], V1601[2][1]]), [shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"]),
  (shen_get_fn_js(shen_synonyms_help)(V1601[2][2]))) : (shen_tail_call(shen_interror, "odd number of synonyms~%")([shen_tuple, [], []]))));
}
shen_synonyms_help;

function shen_pushnew(V1602) {
  if (V1602 == undefined) return shen_pushnew;
  return (function lambda1590(V1603) {return (V1603 == undefined) ? lambda1590 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_tail_call(shen_element$question$, V1602), shen_tail_call(shen_value, V1603))) ? (shen_value(V1603)) : (shen_globals[V1603[1]] = [shen_type_cons, V1602, shen_tail_call(shen_value, V1603)]));});});
}
shen_pushnew;

