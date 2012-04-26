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

function shen_$lt$defprolog$gt$(V1124) {
  if (V1124 == undefined) return shen_$lt$defprolog$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$predicate$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$predicate$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), shen_tail_call(shen_tail_call(shen_map, (function lambda1454(X) {return (X == undefined) ? lambda1454 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_insert_predicate), shen_tail_call(shen_snd, Parse$_$lt$predicate$asterisk$$gt$))(X));});})), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)))[1]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$predicate$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$predicate$asterisk$$gt$), V1124))
))
;
}
shen_$lt$defprolog$gt$;

function shen_prolog_error(V1125) {
  if (V1125 == undefined) return shen_prolog_error;
  return (function lambda1455(V1126) {return (V1126 == undefined) ? lambda1455 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "prolog syntax error in ~A here:~%~% ~A~%")([shen_tuple, V1125, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V1126), []]]));});});
}
shen_prolog_error;

function shen_next_50(V1131) {
  if (V1131 == undefined) return shen_next_50;
  return (function lambda1456(V1132) {return (V1132 == undefined) ? lambda1456 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1132))) ? "" : ((shen_tail_call(function() {return shen_equal$question$_js(0, V1131);})) ? "" : ((shen_is_type_js(V1132, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_decons_string), V1132[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), (V1131 - 1)), V1132[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_next_50"])))));});});
}
shen_next_50;

function shen_decons_string(V1133) {
  if (V1133 == undefined) return shen_decons_string;
  return (((shen_is_type_js(V1133, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1133[1]);}) && (shen_is_type_js(V1133[2], shen_type_cons) && (shen_is_type_js(V1133[2][2], shen_type_cons) && (shen_empty$question$_js(V1133[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "~S ")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1133), []])) : (shen_tail_call(shen_intmake_string, "~R ")([shen_tuple, V1133, []])));
}
shen_decons_string;

function shen_insert_predicate(V1134) {
  if (V1134 == undefined) return shen_insert_predicate;
  return (function lambda1457(V1135) {return (V1135 == undefined) ? lambda1457 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1135, shen_type_cons) && (shen_is_type_js(V1135[2], shen_type_cons) && (shen_empty$question$_js(V1135[2][2]))))) ? [shen_type_cons, [shen_type_cons, V1134, V1135[1]], [shen_type_cons, [shen_type_symbol, "$colon$_"], V1135[2]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_predicate"])));});});
}
shen_insert_predicate;

function shen_$lt$predicate$asterisk$$gt$(V1136) {
  if (V1136 == undefined) return shen_$lt$predicate$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1136), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1136)[2]), shen_tail_call(shen_snd, V1136)))), shen_tail_call(shen_fst, V1136)[1]) : shen_fail_obj)))
;
}
shen_$lt$predicate$asterisk$$gt$;

function shen_$lt$clauses$asterisk$$gt$(V1137) {
  if (V1137 == undefined) return shen_$lt$clauses$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1137))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$clause$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clause$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$clause$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$clause$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clause$asterisk$$gt$), V1137))
))
;
}
shen_$lt$clauses$asterisk$$gt$;

function shen_$lt$clause$asterisk$$gt$(V1138) {
  if (V1138 == undefined) return shen_$lt$clause$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$end$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$end$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$end$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$end$asterisk$$gt$), Parse$_$lt$body$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), V1138))
))
;
}
shen_$lt$clause$asterisk$$gt$;

function shen_$lt$head$asterisk$$gt$(V1139) {
  if (V1139 == undefined) return shen_$lt$head$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1139))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$term$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$term$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$term$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), Parse$_$lt$term$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$term$asterisk$$gt$), V1139))
))
;
}
shen_$lt$head$asterisk$$gt$;

function shen_$lt$term$asterisk$$gt$(V1140) {
  if (V1140 == undefined) return shen_$lt$term$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1140), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1140)[2]), shen_tail_call(shen_snd, V1140)))), ((((!shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, V1140)[1]);})) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), shen_tail_call(shen_fst, V1140)[1]))) ? shen_tail_call(shen_get_fn_js(shen_eval_cons), shen_tail_call(shen_fst, V1140)[1]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$term$asterisk$$gt$;

function shen_legitimate_term$question$(V1145) {
  if (V1145 == undefined) return shen_legitimate_term$question$;
  return (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_empty$question$_js(V1145[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V1145[2][1]) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V1145[2][2][1])) : (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1145[2][2][1]);}) && (shen_empty$question$_js(V1145[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V1145[2][1])) : (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1145[2][2][1]);}) && (shen_empty$question$_js(V1145[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V1145[2][1])) : ((shen_is_type_js(V1145, shen_type_cons)) ? false : true))));
}
shen_legitimate_term$question$;

function shen_eval_cons(V1146) {
  if (V1146 == undefined) return shen_eval_cons;
  return (((shen_is_type_js(V1146, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1146[1]);}) && (shen_is_type_js(V1146[2], shen_type_cons) && (shen_is_type_js(V1146[2][2], shen_type_cons) && (shen_empty$question$_js(V1146[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][1]), shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][2][1])] : (((shen_is_type_js(V1146, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1146[1]);}) && (shen_is_type_js(V1146[2], shen_type_cons) && (shen_is_type_js(V1146[2][2], shen_type_cons) && (shen_empty$question$_js(V1146[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][1]), V1146[2][2]]] : V1146));
}
shen_eval_cons;

function shen_$lt$body$asterisk$$gt$(V1147) {
  if (V1147 == undefined) return shen_$lt$body$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1147))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$literal$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$literal$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$body$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$literal$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), Parse$_$lt$literal$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$literal$asterisk$$gt$), V1147))
))
;
}
shen_$lt$body$asterisk$$gt$;

function shen_$lt$literal$asterisk$$gt$(V1148) {
  if (V1148 == undefined) return shen_$lt$literal$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1148), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1148)[2]), shen_tail_call(shen_snd, V1148)))), ((shen_is_type_js(shen_tail_call(shen_fst, V1148)[1], shen_type_cons)) ? shen_tail_call(shen_fst, V1148)[1] : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1148), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V1148)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1148)[2]), shen_tail_call(shen_snd, V1148)))), [shen_type_cons, [shen_type_symbol, "cut"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], []]]) : shen_fail_obj)))
;
}
shen_$lt$literal$asterisk$$gt$;

function shen_$lt$end$asterisk$$gt$(V1149) {
  if (V1149 == undefined) return shen_$lt$end$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1149), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1149)[2]), shen_tail_call(shen_snd, V1149)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1149)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$end$asterisk$$gt$;

function shen_cut(V1150) {
  if (V1150 == undefined) return shen_cut;
  return (function lambda1459(V1151) {return (V1151 == undefined) ? lambda1459 : new Shen_tco_obj(function() {return (function lambda1458(V1152) {return (V1152 == undefined) ? lambda1458 : new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, false);})) ? V1150 : Result);});})(shen_tail_call(V1152)))
;});});});});
}
shen_cut;

function shen_insert$_modes(V1153) {
  if (V1153 == undefined) return shen_insert$_modes;
  return (((shen_is_type_js(V1153, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1153[1]);}) && (shen_is_type_js(V1153[2], shen_type_cons) && (shen_is_type_js(V1153[2][2], shen_type_cons) && (shen_empty$question$_js(V1153[2][2][2]))))))) ? V1153 : (((shen_empty$question$_js(V1153))) ? [] : ((shen_is_type_js(V1153, shen_type_cons)) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1153[1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_modes), V1153[2]), [shen_type_cons, [shen_type_symbol, "_"], []]]]] : V1153)));
}
shen_insert$_modes;

function shen_s_prolog(V1154) {
  if (V1154 == undefined) return shen_s_prolog;
  return (shen_tail_call(shen_map, (function lambda1460(V1155) {return (V1155 == undefined) ? lambda1460 : new Shen_tco_obj(function() {return (shen_eval(V1155));});}))(shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), V1154)));
}
shen_s_prolog;

function shen_prolog_$gt$shen(V1156) {
  if (V1156 == undefined) return shen_prolog_$gt$shen;
  return (shen_tail_call(shen_map, (function lambda1461(V1157) {return (V1157 == undefined) ? lambda1461 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_compile$_prolog$_procedure)(V1157));});}))(shen_tail_call(shen_get_fn_js(shen_group$_clauses), shen_tail_call(shen_tail_call(shen_map, (function lambda1462(V1158) {return (V1158 == undefined) ? lambda1462 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog$_clause)(V1158));});})), shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1463(V1159) {return (V1159 == undefined) ? lambda1463 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_head$_abstraction)(V1159));});})), V1156)))));
}
shen_prolog_$gt$shen;

function shen_s_prolog$_clause(V1160) {
  if (V1160 == undefined) return shen_s_prolog$_clause;
  return (((shen_is_type_js(V1160, shen_type_cons) && (shen_is_type_js(V1160[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1160[2][1]);}) && (shen_is_type_js(V1160[2][2], shen_type_cons) && (shen_empty$question$_js(V1160[2][2][2]))))))) ? [shen_type_cons, V1160[1], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_map, (function lambda1464(V1161) {return (V1161 == undefined) ? lambda1464 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog$_literal)(V1161));});})), V1160[2][2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_clause"])));
}
shen_s_prolog$_clause;

function shen_head$_abstraction(V1162) {
  if (V1162 == undefined) return shen_head$_abstraction;
  return (((shen_is_type_js(V1162, shen_type_cons) && (shen_is_type_js(V1162[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1162[2][1]);}) && (shen_is_type_js(V1162[2][2], shen_type_cons) && ((shen_empty$question$_js(V1162[2][2][2])) && (shen_tail_call(shen_get_fn_js(shen_complexity$_head), V1162[1]) < shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$maxcomplexity$asterisk$"])))))))) ? [shen_type_cons, V1162, []] : (((shen_is_type_js(V1162, shen_type_cons) && (shen_is_type_js(V1162[1], shen_type_cons) && (shen_is_type_js(V1162[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1162[2][1]);}) && (shen_is_type_js(V1162[2][2], shen_type_cons) && (shen_empty$question$_js(V1162[2][2][2])))))))) ? ((function(Terms) {return new Shen_tco_obj(function() {return ((function(XTerms) {return new Shen_tco_obj(function() {return ((function(Literal) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return [shen_type_cons, Clause, []];});})([shen_type_cons, [shen_type_cons, V1162[1][1], Terms], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, Literal, V1162[2][2][1]], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "unify"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), Terms), [shen_type_cons, XTerms, []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1162[1][2]))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1465(Y) {return (Y == undefined) ? lambda1465 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "V"]));});})), V1162[1][2])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_head$_abstraction"]))));
}
shen_head$_abstraction;

function shen_complexity$_head(V1167) {
  if (V1167 == undefined) return shen_complexity$_head;
  return ((shen_is_type_js(V1167, shen_type_cons)) ? (shen_get_fn_js(shen_product)(shen_tail_call(shen_tail_call(shen_map, (function lambda1466(V1168) {return (V1168 == undefined) ? lambda1466 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_complexity)(V1168));});})), V1167[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_complexity$_head"])));
}
shen_complexity$_head;

function shen_complexity(V1176) {
  if (V1176 == undefined) return shen_complexity;
  return (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[2][1][1]);}) && (shen_is_type_js(V1176[2][1][2], shen_type_cons) && (shen_is_type_js(V1176[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1176[2][1][2][2][2])) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_empty$question$_js(V1176[2][2][2])))))))))))) ? (shen_get_fn_js(shen_complexity)(V1176[2][1])) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2]))))))))) ? (2 * (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][1], V1176[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][2], V1176[2][2]]]))) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2]))))))))) ? (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][1], V1176[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][2], V1176[2][2]]])) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && ((shen_empty$question$_js(V1176[2][2][2])) && shen_tail_call(shen_variable$question$, V1176[2][1]))))))) ? 1 : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2])))))))) ? 2 : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2])))))))) ? 1 : (shen_get_fn_js(shen_complexity)([shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]))))))));
}
shen_complexity;

function shen_product(V1177) {
  if (V1177 == undefined) return shen_product;
  return (((shen_empty$question$_js(V1177))) ? 1 : ((shen_is_type_js(V1177, shen_type_cons)) ? (V1177[1] * shen_tail_call(shen_get_fn_js(shen_product), V1177[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_product"]))));
}
shen_product;

function shen_s_prolog$_literal(V1178) {
  if (V1178 == undefined) return shen_s_prolog$_literal;
  return (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_is_type_js(V1178[2][2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V1178[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1178[2][2][1]), []]]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "when"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1178[2][1]), []]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_is_type_js(V1178[2][2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V1178[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1178[2][2][1]), []]]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fwhen"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1178[2][1]), []]] : ((shen_is_type_js(V1178, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), V1178[1]), V1178[2]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_literal"])))))));
}
shen_s_prolog$_literal;

function shen_insert$_deref(V1179) {
  if (V1179 == undefined) return shen_insert$_deref;
  return ((shen_tail_call(shen_variable$question$, V1179)) ? [shen_type_cons, [shen_type_symbol, "shen_deref"], [shen_type_cons, V1179, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V1179, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1179[1]), shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1179[2])] : V1179));
}
shen_insert$_deref;

function shen_insert$_lazyderef(V1180) {
  if (V1180 == undefined) return shen_insert$_lazyderef;
  return ((shen_tail_call(shen_variable$question$, V1180)) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, V1180, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V1180, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1180[1]), shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1180[2])] : V1180));
}
shen_insert$_lazyderef;

function shen_m$_prolog$_to$_s_prolog$_predicate(V1181) {
  if (V1181 == undefined) return shen_m$_prolog$_to$_s_prolog$_predicate;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1181);})) ? [shen_type_symbol, "unify"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$excl$"], V1181);})) ? [shen_type_symbol, "unify$excl$"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$eq$"], V1181);})) ? [shen_type_symbol, "identical"] : V1181)));
}
shen_m$_prolog$_to$_s_prolog$_predicate;

function shen_group$_clauses(V1182) {
  if (V1182 == undefined) return shen_group$_clauses;
  return (((shen_empty$question$_js(V1182))) ? [] : ((shen_is_type_js(V1182, shen_type_cons)) ? ((function(Group) {return new Shen_tco_obj(function() {return ((function(Rest) {return new Shen_tco_obj(function() {return [shen_type_cons, Group, shen_tail_call(shen_get_fn_js(shen_group$_clauses), Rest)];});})(shen_tail_call(shen_tail_call(shen_difference, V1182), Group)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), (function lambda1467(X) {return (X == undefined) ? lambda1467 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_same$_predicate$question$), V1182[1])(X));});})), V1182)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_group$_clauses"]))));
}
shen_group$_clauses;

function shen_collect(V1185) {
  if (V1185 == undefined) return shen_collect;
  return (function lambda1468(V1186) {return (V1186 == undefined) ? lambda1468 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1186))) ? [] : ((shen_is_type_js(V1186, shen_type_cons)) ? ((shen_tail_call(shen_get_fn_js(V1185), V1186[1])) ? [shen_type_cons, V1186[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), V1185), V1186[2])] : (shen_tail_call(shen_get_fn_js(shen_collect), V1185)(V1186[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_collect"]))));});});
}
shen_collect;

function shen_same$_predicate$question$(V1203) {
  if (V1203 == undefined) return shen_same$_predicate$question$;
  return (function lambda1469(V1204) {return (V1204 == undefined) ? lambda1469 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1203, shen_type_cons) && (shen_is_type_js(V1203[1], shen_type_cons) && (shen_is_type_js(V1204, shen_type_cons) && shen_is_type_js(V1204[1], shen_type_cons))))) ? shen_equal$question$_js(V1203[1][1], V1204[1][1]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_same$_predicate$question$"])));});});
}
shen_same$_predicate$question$;

function shen_compile$_prolog$_procedure(V1205) {
  if (V1205 == undefined) return shen_compile$_prolog$_procedure;
  return ((function(F) {return new Shen_tco_obj(function() {return ((function(Shen) {return new Shen_tco_obj(function() {return Shen;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_clauses_to_shen), F), V1205)))
;});})(shen_tail_call(shen_get_fn_js(shen_procedure$_name), V1205)))
;
}
shen_compile$_prolog$_procedure;

function shen_procedure$_name(V1218) {
  if (V1218 == undefined) return shen_procedure$_name;
  return (((shen_is_type_js(V1218, shen_type_cons) && (shen_is_type_js(V1218[1], shen_type_cons) && shen_is_type_js(V1218[1][1], shen_type_cons)))) ? V1218[1][1][1] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_procedure$_name"])));
}
shen_procedure$_name;

function shen_clauses_to_shen(V1219) {
  if (V1219 == undefined) return shen_clauses_to_shen;
  return (function lambda1474(V1220) {return (V1220 == undefined) ? lambda1474 : new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(AUM$_instructions) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ShenDef;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V1219, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_catch_cut), shen_tail_call(shen_get_fn_js(shen_nest_disjunct), shen_tail_call(shen_tail_call(shen_map, (function lambda1473(V1223) {return (V1223 == undefined) ? lambda1473 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_aum$_to$_shen)(V1223));});})), AUM$_instructions)))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1472(X) {return (X == undefined) ? lambda1472 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_aum), X)(Parameters));});})), Linear)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V1219), shen_tail_call(shen_tail_call(shen_map, (function lambda1471(V1222) {return (V1222 == undefined) ? lambda1471 : new Shen_tco_obj(function() {return (shen_head(V1222));});})), V1220))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1470(V1221) {return (V1221 == undefined) ? lambda1470 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_linearise_clause)(V1221));});})), V1220)))
;});});
}
shen_clauses_to_shen;

function shen_catch_cut(V1224) {
  if (V1224 == undefined) return shen_catch_cut;
  return (((!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), [shen_type_symbol, "cut"]), V1224))) ? V1224 : [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_catchpoint"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_cutpoint"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, V1224, []]]], []]]]]);
}
shen_catch_cut;

function shen_catchpoint() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$catch$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$catch$asterisk$"])));}
shen_catchpoint;

function shen_cutpoint(V1229) {
  if (V1229 == undefined) return shen_cutpoint;
  return (function lambda1475(V1230) {return (V1230 == undefined) ? lambda1475 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1230, V1229);})) ? false : V1230);});});
}
shen_cutpoint;

function shen_nest_disjunct(V1232) {
  if (V1232 == undefined) return shen_nest_disjunct;
  return (((shen_is_type_js(V1232, shen_type_cons) && (shen_empty$question$_js(V1232[2])))) ? V1232[1] : ((shen_is_type_js(V1232, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_lisp_or), V1232[1])(shen_tail_call(shen_get_fn_js(shen_nest_disjunct), V1232[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_nest_disjunct"]))));
}
shen_nest_disjunct;

function shen_lisp_or(V1233) {
  if (V1233 == undefined) return shen_lisp_or;
  return (function lambda1476(V1234) {return (V1234 == undefined) ? lambda1476 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, V1233, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, false, []]]], [shen_type_cons, V1234, [shen_type_cons, [shen_type_symbol, "Case"], []]]]], []]]]];});});
}
shen_lisp_or;

function shen_prolog_aritycheck(V1237) {
  if (V1237 == undefined) return shen_prolog_aritycheck;
  return (function lambda1477(V1238) {return (V1238 == undefined) ? lambda1477 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1238, shen_type_cons) && (shen_empty$question$_js(V1238[2])))) ? (shen_tail_call(shen_length, V1238[1]) - 1) : (((shen_is_type_js(V1238, shen_type_cons) && shen_is_type_js(V1238[2], shen_type_cons))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V1238[1]), shen_tail_call(shen_length, V1238[2][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V1237)(V1238[2])) : (shen_tail_call(shen_interror, "arity error in prolog procedure ~A~%")([shen_tuple, [shen_type_cons, V1237, []], []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_prolog_aritycheck"]))));});});
}
shen_prolog_aritycheck;

function shen_linearise_clause(V1239) {
  if (V1239 == undefined) return shen_linearise_clause;
  return (((shen_is_type_js(V1239, shen_type_cons) && (shen_is_type_js(V1239[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1239[2][1]);}) && (shen_is_type_js(V1239[2][2], shen_type_cons) && (shen_empty$question$_js(V1239[2][2][2]))))))) ? ((function(Linear) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_clause$_form)(Linear));});})(shen_tail_call(shen_get_fn_js(shen_linearise), [shen_type_cons, V1239[1], V1239[2][2]])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise_clause"])));
}
shen_linearise_clause;

function shen_clause$_form(V1240) {
  if (V1240 == undefined) return shen_clause$_form;
  return (((shen_is_type_js(V1240, shen_type_cons) && (shen_is_type_js(V1240[2], shen_type_cons) && (shen_empty$question$_js(V1240[2][2]))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_explicit$_modes), V1240[1]), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cf$_help), V1240[2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_clause$_form"])));
}
shen_clause$_form;

function shen_explicit$_modes(V1241) {
  if (V1241 == undefined) return shen_explicit$_modes;
  return ((shen_is_type_js(V1241, shen_type_cons)) ? [shen_type_cons, V1241[1], shen_tail_call(shen_tail_call(shen_map, (function lambda1478(V1242) {return (V1242 == undefined) ? lambda1478 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_em$_help)(V1242));});})), V1241[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_explicit$_modes"])));
}
shen_explicit$_modes;

function shen_em$_help(V1243) {
  if (V1243 == undefined) return shen_em$_help;
  return (((shen_is_type_js(V1243, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1243[1]);}) && (shen_is_type_js(V1243[2], shen_type_cons) && (shen_is_type_js(V1243[2][2], shen_type_cons) && (shen_empty$question$_js(V1243[2][2][2]))))))) ? V1243 : [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1243, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]);
}
shen_em$_help;

function shen_cf$_help(V1244) {
  if (V1244 == undefined) return shen_cf$_help;
  return (((shen_is_type_js(V1244, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V1244[1]);}) && (shen_is_type_js(V1244[2], shen_type_cons) && (shen_is_type_js(V1244[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1244[2][1][1]);}) && (shen_is_type_js(V1244[2][1][2], shen_type_cons) && (shen_is_type_js(V1244[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1244[2][1][2][2][2])) && (shen_is_type_js(V1244[2][2], shen_type_cons) && (shen_empty$question$_js(V1244[2][2][2])))))))))))) ? [shen_type_cons, [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$occurs$asterisk$"])) ? [shen_type_symbol, "unify$excl$"] : [shen_type_symbol, "unify"]), V1244[2][1][2]], shen_tail_call(shen_get_fn_js(shen_cf$_help), V1244[2][2][1])] : V1244);
}
shen_cf$_help;

function shen_occurs_check(V1249) {
  if (V1249 == undefined) return shen_occurs_check;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1249);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1249);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "occurs-check expects + or -~%")([]))));
}
shen_occurs_check;

function shen_aum(V1250) {
  if (V1250 == undefined) return shen_aum;
  return (function lambda1479(V1251) {return (V1251 == undefined) ? lambda1479 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1250, shen_type_cons) && (shen_is_type_js(V1250[1], shen_type_cons) && (shen_is_type_js(V1250[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1250[2][1]);}) && (shen_is_type_js(V1250[2][2], shen_type_cons) && (shen_empty$question$_js(V1250[2][2][2])))))))) ? ((function(MuApplication) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), MuApplication)([shen_type_symbol, "$plus$"]));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1250[1][2], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_continuation$_call), V1250[1][2]), V1250[2][2][1]), []]]]), V1251)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aum"])));});});
}
shen_aum;

function shen_continuation$_call(V1252) {
  if (V1252 == undefined) return shen_continuation$_call;
  return (function lambda1480(V1253) {return (V1253 == undefined) ? lambda1480 : new Shen_tco_obj(function() {return ((function(VTerms) {return new Shen_tco_obj(function() {return ((function(VBody) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cc$_help), Free)(V1253));});})(shen_tail_call(shen_tail_call(shen_remove, [shen_type_symbol, "Throwcontrol"]), shen_tail_call(shen_tail_call(shen_difference, VBody), VTerms))))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1253)))
;});})([shen_type_cons, [shen_type_symbol, "ProcessN"], shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1252)]))
;});});
}
shen_continuation$_call;

function shen_remove(V1256) {
  if (V1256 == undefined) return shen_remove;
  return (function lambda1481(V1257) {return (V1257 == undefined) ? lambda1481 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1257))) ? [] : (((shen_is_type_js(V1257, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V1257[1], V1256);}))) ? (shen_tail_call(shen_remove, V1257[1])(V1257[2])) : ((shen_is_type_js(V1257, shen_type_cons)) ? [shen_type_cons, V1257[1], shen_tail_call(shen_tail_call(shen_remove, V1256), V1257[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "remove"])))));});});
}
shen_remove;

function shen_cc$_help(V1259) {
  if (V1259 == undefined) return shen_cc$_help;
  return (function lambda1482(V1260) {return (V1260 == undefined) ? lambda1482 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1259)) && (shen_empty$question$_js(V1260)))) ? [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]] : (((shen_empty$question$_js(V1260))) ? [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1259, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]], []]]]]]]]] : (((shen_empty$question$_js(V1259))) ? [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V1260, []]]]] : [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1259, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V1260, []]]]], []]]]]]]]])));});});
}
shen_cc$_help;

function shen_make$_mu$_application(V1261) {
  if (V1261 == undefined) return shen_make$_mu$_application;
  return (function lambda1483(V1262) {return (V1262 == undefined) ? lambda1483 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1261, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1261[1]);}) && (shen_is_type_js(V1261[2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][1])) && (shen_is_type_js(V1261[2][2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][2][2])) && (shen_empty$question$_js(V1262))))))))) ? V1261[2][2][1] : (((shen_is_type_js(V1261, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1261[1]);}) && (shen_is_type_js(V1261[2], shen_type_cons) && (shen_is_type_js(V1261[2][1], shen_type_cons) && (shen_is_type_js(V1261[2][2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][2][2])) && shen_is_type_js(V1262, shen_type_cons)))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1261[2][1][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1261[2][1][2], V1261[2][2]]]), V1262[2]), []]]], [shen_type_cons, V1262[1], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_make$_mu$_application"]))));});});
}
shen_make$_mu$_application;

function shen_mu$_reduction(V1269) {
  if (V1269 == undefined) return shen_mu$_reduction;
  return (function lambda1484(V1270) {return (V1270 == undefined) ? lambda1484 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1269[1][2][1][1]);}) && (shen_is_type_js(V1269[1][2][1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][1][2][2][2])) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && (shen_empty$question$_js(V1269[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2][1], V1269[1][2][2]]], V1269[2]])(V1269[1][2][1][2][2][1])) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$_"], V1269[1][2][1]);})))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1])(V1270)) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ephemeral$_variable$question$), V1269[1][2][1]), V1269[2][1])))))))))) ? (shen_tail_call(shen_tail_call(shen_subst, V1269[2][1]), V1269[1][2][1])(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), V1270))) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(shen_variable$question$, V1269[1][2][1])))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1269[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, V1269[2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), V1270), []]]]]]] : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1270);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V1269[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1270);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V1269[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1270);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2], V1269[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1270);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2], V1269[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1269[1][2][1]), [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1269[1][2][1])), [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], []]]]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : V1269))))))));});});
}
shen_mu$_reduction;

function shen_rcons$_form(V1271) {
  if (V1271 == undefined) return shen_rcons$_form;
  return ((shen_is_type_js(V1271, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1271[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1271[2]), []]]] : V1271);
}
shen_rcons$_form;

function shen_remove$_modes(V1272) {
  if (V1272 == undefined) return shen_remove$_modes;
  return (((shen_is_type_js(V1272, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1272[1]);}) && (shen_is_type_js(V1272[2], shen_type_cons) && (shen_is_type_js(V1272[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1272[2][2][1]);}) && (shen_empty$question$_js(V1272[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V1272[2][1])) : (((shen_is_type_js(V1272, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1272[1]);}) && (shen_is_type_js(V1272[2], shen_type_cons) && (shen_is_type_js(V1272[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1272[2][2][1]);}) && (shen_empty$question$_js(V1272[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V1272[2][1])) : ((shen_is_type_js(V1272, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1272[1]), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1272[2])] : V1272)));
}
shen_remove$_modes;

function shen_ephemeral$_variable$question$(V1273) {
  if (V1273 == undefined) return shen_ephemeral$_variable$question$;
  return (function lambda1485(V1274) {return (V1274 == undefined) ? lambda1485 : new Shen_tco_obj(function() {return (shen_tail_call(shen_variable$question$, V1273) && shen_tail_call(shen_variable$question$, V1274));});});
}
shen_ephemeral$_variable$question$;

function shen_prolog$_constant$question$(V1283) {
  if (V1283 == undefined) return shen_prolog$_constant$question$;
  return ((shen_is_type_js(V1283, shen_type_cons)) ? false : true);
}
shen_prolog$_constant$question$;

function shen_aum$_to$_shen(V1284) {
  if (V1284 == undefined) return shen_aum$_to$_shen;
  return (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_be"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1284[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_result"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_dereferencing"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_else"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variable"], V1284[2][2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_pvar$question$"], [shen_type_cons, V1284[1], []]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_non_empty"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V1284[2][2][2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, V1284[1], []]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && ((shen_empty$question$_js(V1284[2][2][2][2][1])) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1284[2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2][2][2])))))))))))))))))) ? (shen_get_fn_js(shen_aum$_to$_shen)(V1284[2][2][2][2][2][2][2][1])) : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2][1], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1284[2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2][2][2])))))))))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1284[2][2][2][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1284[2][2][2][2][1][2], V1284[2][2][2][2][2]]]]]]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_bindv"], [shen_type_cons, V1284[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_chwild), V1284[2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_unbindv"], [shen_type_cons, V1284[2][1], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]]], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "identical"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2]))))))))))) ? [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V1284[2][2][2][2][1], [shen_type_cons, V1284[1], []]]] : ((shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, V1284);})) ? false : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "head"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "hd"], V1284[2][2][2]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tail"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "tl"], V1284[2][2][2]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_pop"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_stack"], V1284[2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2]))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "call"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_continuation"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call$_the$_continuation), shen_tail_call(shen_get_fn_js(shen_chwild), V1284[2][2][2][1])), [shen_type_symbol, "ProcessN"]), [shen_type_symbol, "Continuation"]), []]]] : V1284))))))))))))));
}
shen_aum$_to$_shen;

function shen_chwild(V1285) {
  if (V1285 == undefined) return shen_chwild;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V1285, [shen_type_symbol, "$_"]);})) ? [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]] : ((shen_is_type_js(V1285, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1486(V1286) {return (V1286 == undefined) ? lambda1486 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_chwild)(V1286));});}))(V1285)) : V1285));
}
shen_chwild;

function shen_newpv(V1287) {
  if (V1287 == undefined) return shen_newpv;
  return ((function(Count$plus$1) {return new Shen_tco_obj(function() {return ((function(IncVar) {return new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(ResizeVectorIfNeeded) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_mk_pvar)(Count$plus$1));});})(((shen_tail_call(function() {return shen_equal$question$_js(Count$plus$1, shen_tail_call(shen_limit, Vector));})) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resizeprocessvector), V1287), Count$plus$1) : [shen_type_symbol, "shen_skip"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1287)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1287, Count$plus$1)))
;});})((shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1287) + 1)))
;
}
shen_newpv;

function shen_resizeprocessvector(V1288) {
  if (V1288 == undefined) return shen_resizeprocessvector;
  return (function lambda1487(V1289) {return (V1289 == undefined) ? lambda1487 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1288, BigVector);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resize_vector), Vector), (V1289 + V1289)), [shen_type_symbol, "shen__null_"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1288)))
;});});
}
shen_resizeprocessvector;

function shen_resize_vector(V1290) {
  if (V1290 == undefined) return shen_resize_vector;
  return (function lambda1489(V1291) {return (V1291 == undefined) ? lambda1489 : new Shen_tco_obj(function() {return (function lambda1488(V1292) {return (V1292 == undefined) ? lambda1488 : new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector), V1290), BigVector), shen_tail_call(shen_limit, V1290)), V1291)(V1292));});})(shen_absvector_set_js(shen_tail_call(shen_absvector, (1 + V1291)), 0, V1291)))
;});});});});
}
shen_resize_vector;

function shen_copy_vector(V1293) {
  if (V1293 == undefined) return shen_copy_vector;
  return (function lambda1493(V1294) {return (V1294 == undefined) ? lambda1493 : new Shen_tco_obj(function() {return (function lambda1492(V1295) {return (V1295 == undefined) ? lambda1492 : new Shen_tco_obj(function() {return (function lambda1491(V1296) {return (V1296 == undefined) ? lambda1491 : new Shen_tco_obj(function() {return (function lambda1490(V1297) {return (V1297 == undefined) ? lambda1490 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (1 + V1295)), (V1296 + 1)), V1297)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), 1), V1293), V1294), (1 + V1295))));});});});});});});});});
}
shen_copy_vector;

function shen_copy_vector_stage_1(V1300) {
  if (V1300 == undefined) return shen_copy_vector_stage_1;
  return (function lambda1496(V1301) {return (V1301 == undefined) ? lambda1496 : new Shen_tco_obj(function() {return (function lambda1495(V1302) {return (V1302 == undefined) ? lambda1495 : new Shen_tco_obj(function() {return (function lambda1494(V1303) {return (V1303 == undefined) ? lambda1494 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1303, V1300);})) ? V1302 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), (1 + V1300)), V1301), shen_absvector_set_js(V1302, V1300, shen_absvector_ref_js(V1301, V1300)))(V1303)));});});});});});});
}
shen_copy_vector_stage_1;

function shen_copy_vector_stage_2(V1307) {
  if (V1307 == undefined) return shen_copy_vector_stage_2;
  return (function lambda1499(V1308) {return (V1308 == undefined) ? lambda1499 : new Shen_tco_obj(function() {return (function lambda1498(V1309) {return (V1309 == undefined) ? lambda1498 : new Shen_tco_obj(function() {return (function lambda1497(V1310) {return (V1310 == undefined) ? lambda1497 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1308, V1307);})) ? V1310 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (V1307 + 1)), V1308), V1309)(shen_absvector_set_js(V1310, V1307, V1309))));});});});});});});
}
shen_copy_vector_stage_2;

function shen_mk_pvar(V1312) {
  if (V1312 == undefined) return shen_mk_pvar;
  return shen_absvector_set_js(shen_absvector_set_js(shen_tail_call(shen_absvector, 2), 0, [shen_type_symbol, "shen_pvar"]), 1, V1312);
}
shen_mk_pvar;

function shen_pvar$question$(V1313) {
  if (V1313 == undefined) return shen_pvar$question$;
  return (shen_absvector$question$_js(V1313) && shen_tail_call(function() {return shen_equal$question$_js(shen_absvector_ref_js(V1313, 0), [shen_type_symbol, "shen_pvar"]);}));
}
shen_pvar$question$;

function shen_bindv(V1314) {
  if (V1314 == undefined) return shen_bindv;
  return (function lambda1501(V1315) {return (V1315 == undefined) ? lambda1501 : new Shen_tco_obj(function() {return (function lambda1500(V1316) {return (V1316 == undefined) ? lambda1500 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V1314, 1), V1315);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1316)))
;});});});});
}
shen_bindv;

function shen_unbindv(V1317) {
  if (V1317 == undefined) return shen_unbindv;
  return (function lambda1502(V1318) {return (V1318 == undefined) ? lambda1502 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V1317, 1), [shen_type_symbol, "shen__null_"]);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1318)))
;});});
}
shen_unbindv;

function shen_incinfs() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$infs$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"])));}
shen_incinfs;

function shen_call$_the$_continuation(V1319) {
  if (V1319 == undefined) return shen_call$_the$_continuation;
  return (function lambda1504(V1320) {return (V1320 == undefined) ? lambda1504 : new Shen_tco_obj(function() {return (function lambda1503(V1321) {return (V1321 == undefined) ? lambda1503 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1319, shen_type_cons) && (shen_is_type_js(V1319[1], shen_type_cons) && (shen_empty$question$_js(V1319[2]))))) ? [shen_type_cons, V1319[1][1], shen_tail_call(shen_tail_call(shen_append, V1319[1][2]), [shen_type_cons, V1320, [shen_type_cons, V1321, []]])] : (((shen_is_type_js(V1319, shen_type_cons) && shen_is_type_js(V1319[1], shen_type_cons))) ? ((function(NewContinuation) {return new Shen_tco_obj(function() {return [shen_type_cons, V1319[1][1], shen_tail_call(shen_tail_call(shen_append, V1319[1][2]), [shen_type_cons, V1320, [shen_type_cons, NewContinuation, []]])];});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V1319[2]), V1320), V1321)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call$_the$_continuation"]))));});});});});
}
shen_call$_the$_continuation;

function shen_newcontinuation(V1322) {
  if (V1322 == undefined) return shen_newcontinuation;
  return (function lambda1506(V1323) {return (V1323 == undefined) ? lambda1506 : new Shen_tco_obj(function() {return (function lambda1505(V1324) {return (V1324 == undefined) ? lambda1505 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1322))) ? V1324 : (((shen_is_type_js(V1322, shen_type_cons) && shen_is_type_js(V1322[1], shen_type_cons))) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_cons, V1322[1][1], shen_tail_call(shen_tail_call(shen_append, V1322[1][2]), [shen_type_cons, V1323, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V1322[2]), V1323), V1324), []]])], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_newcontinuation"]))));});});});});
}
shen_newcontinuation;

function shen_return(V1329) {
  if (V1329 == undefined) return shen_return;
  return (function lambda1508(V1330) {return (V1330 == undefined) ? lambda1508 : new Shen_tco_obj(function() {return (function lambda1507(V1331) {return (V1331 == undefined) ? lambda1507 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_deref), V1329)(V1330));});});});});
}
shen_return;

function shen_measure$amp$return(V1336) {
  if (V1336 == undefined) return shen_measure$amp$return;
  return (function lambda1510(V1337) {return (V1337 == undefined) ? lambda1510 : new Shen_tco_obj(function() {return (function lambda1509(V1338) {return (V1338 == undefined) ? lambda1509 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~A inferences~%"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"]), []]),
  (shen_tail_call(shen_get_fn_js(shen_deref), V1336)(V1337)));});});});});
}
shen_measure$amp$return;

function shen_unify(V1339) {
  if (V1339 == undefined) return shen_unify;
  return (function lambda1513(V1340) {return (V1340 == undefined) ? lambda1513 : new Shen_tco_obj(function() {return (function lambda1512(V1341) {return (V1341 == undefined) ? lambda1512 : new Shen_tco_obj(function() {return (function lambda1511(V1342) {return (V1342 == undefined) ? lambda1511 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1339), V1341)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1340), V1341)), V1341)(V1342));});});});});});});
}
shen_unify;

function shen_lzy$eq$(V1359) {
  if (V1359 == undefined) return shen_lzy$eq$;
  return (function lambda1516(V1360) {return (V1360 == undefined) ? lambda1516 : new Shen_tco_obj(function() {return (function lambda1515(V1361) {return (V1361 == undefined) ? lambda1515 : new Shen_tco_obj(function() {return (function lambda1514(V1362) {return (V1362 == undefined) ? lambda1514 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1360, V1359);})) ? (V1362()) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1359)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1359), V1360), V1361)(V1362)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1360)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1360), V1359), V1361)(V1362)) : (((shen_is_type_js(V1359, shen_type_cons) && shen_is_type_js(V1360, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1359[1]), V1361)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1360[1]), V1361)), V1361)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1359[2]), V1361)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1360[2]), V1361)), V1361)(V1362));});}))) : false))));});});});});});});
}
shen_lzy$eq$;

function shen_deref(V1364) {
  if (V1364 == undefined) return shen_deref;
  return (function lambda1517(V1365) {return (V1365 == undefined) ? lambda1517 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1364, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1364[1]), V1365), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1364[2]), V1365)] : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1364)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V1364 : (shen_tail_call(shen_get_fn_js(shen_deref), Value)(V1365)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V1364), V1365)))
 : V1364));});});
}
shen_deref;

function shen_lazyderef(V1366) {
  if (V1366 == undefined) return shen_lazyderef;
  return (function lambda1518(V1367) {return (V1367 == undefined) ? lambda1518 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1366)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V1366 : (shen_tail_call(shen_get_fn_js(shen_lazyderef), Value)(V1367)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V1366), V1367)))
 : V1366);});});
}
shen_lazyderef;

function shen_valvector(V1368) {
  if (V1368 == undefined) return shen_valvector;
  return (function lambda1519(V1369) {return (V1369 == undefined) ? lambda1519 : new Shen_tco_obj(function() {return shen_absvector_ref_js(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1369), shen_absvector_ref_js(V1368, 1));});});
}
shen_valvector;

function shen_unify$excl$(V1370) {
  if (V1370 == undefined) return shen_unify$excl$;
  return (function lambda1522(V1371) {return (V1371 == undefined) ? lambda1522 : new Shen_tco_obj(function() {return (function lambda1521(V1372) {return (V1372 == undefined) ? lambda1521 : new Shen_tco_obj(function() {return (function lambda1520(V1373) {return (V1373 == undefined) ? lambda1520 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1370), V1372)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1371), V1372)), V1372)(V1373));});});});});});});
}
shen_unify$excl$;

function shen_lzy$eq$$excl$(V1390) {
  if (V1390 == undefined) return shen_lzy$eq$$excl$;
  return (function lambda1525(V1391) {return (V1391 == undefined) ? lambda1525 : new Shen_tco_obj(function() {return (function lambda1524(V1392) {return (V1392 == undefined) ? lambda1524 : new Shen_tco_obj(function() {return (function lambda1523(V1393) {return (V1393 == undefined) ? lambda1523 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1391, V1390);})) ? (V1393()) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1390) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1390), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1391), V1392))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1390), V1391), V1392)(V1393)) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1391) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1391), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1390), V1392))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1391), V1390), V1392)(V1393)) : (((shen_is_type_js(V1390, shen_type_cons) && shen_is_type_js(V1391, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1390[1]), V1392)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1391[1]), V1392)), V1392)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1390[2]), V1392)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1391[2]), V1392)), V1392)(V1393));});}))) : false))));});});});});});});
}
shen_lzy$eq$$excl$;

function shen_occurs$question$(V1403) {
  if (V1403 == undefined) return shen_occurs$question$;
  return (function lambda1526(V1404) {return (V1404 == undefined) ? lambda1526 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1404, V1403);})) ? true : ((shen_is_type_js(V1404, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1403), V1404[1]) || shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1403), V1404[2])) : false));});});
}
shen_occurs$question$;

function shen_identical(V1406) {
  if (V1406 == undefined) return shen_identical;
  return (function lambda1529(V1407) {return (V1407 == undefined) ? lambda1529 : new Shen_tco_obj(function() {return (function lambda1528(V1408) {return (V1408 == undefined) ? lambda1528 : new Shen_tco_obj(function() {return (function lambda1527(V1409) {return (V1409 == undefined) ? lambda1527 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1406), V1408)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1407), V1408)), V1408)(V1409));});});});});});});
}
shen_identical;

function shen_lzy$eq$$eq$(V1426) {
  if (V1426 == undefined) return shen_lzy$eq$$eq$;
  return (function lambda1532(V1427) {return (V1427 == undefined) ? lambda1532 : new Shen_tco_obj(function() {return (function lambda1531(V1428) {return (V1428 == undefined) ? lambda1531 : new Shen_tco_obj(function() {return (function lambda1530(V1429) {return (V1429 == undefined) ? lambda1530 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1427, V1426);})) ? (V1429()) : (((shen_is_type_js(V1426, shen_type_cons) && shen_is_type_js(V1427, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1426[1]), V1428)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1427[1]), V1428)), V1428)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), V1426[2]), V1427[2]), V1428)(V1429));});}))) : false));});});});});});});
}
shen_lzy$eq$$eq$;

function shen_pvar(V1431) {
  if (V1431 == undefined) return shen_pvar;
  return (shen_tail_call(shen_intmake_string, "Var~A")([shen_tuple, shen_absvector_ref_js(V1431, 1), []]));
}
shen_pvar;

function shen_bind(V1432) {
  if (V1432 == undefined) return shen_bind;
  return (function lambda1535(V1433) {return (V1433 == undefined) ? lambda1535 : new Shen_tco_obj(function() {return (function lambda1534(V1434) {return (V1434 == undefined) ? lambda1534 : new Shen_tco_obj(function() {return (function lambda1533(V1435) {return (V1435 == undefined) ? lambda1533 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V1432), V1433), V1434),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V1432), V1434),
  Result);});})(shen_tail_call(V1435)))
);});});});});});});
}
shen_bind;

function shen_fwhen(V1450) {
  if (V1450 == undefined) return shen_fwhen;
  return (function lambda1537(V1451) {return (V1451 == undefined) ? lambda1537 : new Shen_tco_obj(function() {return (function lambda1536(V1452) {return (V1452 == undefined) ? lambda1536 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V1450);})) ? (V1452()) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1450);})) ? false : (shen_tail_call(shen_interror, "fwhen expects a boolean: not ~S%")([shen_tuple, V1450, []]))));});});});});
}
shen_fwhen;

function shen_call(V1465) {
  if (V1465 == undefined) return shen_call;
  return (function lambda1539(V1466) {return (V1466 == undefined) ? lambda1539 : new Shen_tco_obj(function() {return (function lambda1538(V1467) {return (V1467 == undefined) ? lambda1538 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1465, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1465[1]), V1466))), V1465[2]), V1466)(V1467)) : false);});});});});
}
shen_call;

function shen_call_help(V1468) {
  if (V1468 == undefined) return shen_call_help;
  return (function lambda1542(V1469) {return (V1469 == undefined) ? lambda1542 : new Shen_tco_obj(function() {return (function lambda1541(V1470) {return (V1470 == undefined) ? lambda1541 : new Shen_tco_obj(function() {return (function lambda1540(V1471) {return (V1471 == undefined) ? lambda1540 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1469))) ? (shen_tail_call(shen_get_fn_js(V1468), V1470)(V1471)) : ((shen_is_type_js(V1469, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(V1468), V1469[1])), V1469[2]), V1470)(V1471)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_help"]))));});});});});});});
}
shen_call_help;

function shen_intprolog(V1472) {
  if (V1472 == undefined) return shen_intprolog;
  return (((shen_is_type_js(V1472, shen_type_cons) && shen_is_type_js(V1472[1], shen_type_cons))) ? ((function(ProcessN) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help), V1472[1][1]), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables), [shen_type_cons, V1472[1][2], [shen_type_cons, V1472[2], []]]), ProcessN))(ProcessN));});})(shen_tail_call(shen_get_fn_js(shen_start_new_prolog_process))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog"])));
}
shen_intprolog;

function shen_intprolog_help(V1473) {
  if (V1473 == undefined) return shen_intprolog_help;
  return (function lambda1544(V1474) {return (V1474 == undefined) ? lambda1544 : new Shen_tco_obj(function() {return (function lambda1543(V1475) {return (V1475 == undefined) ? lambda1543 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1474, shen_type_cons) && (shen_is_type_js(V1474[2], shen_type_cons) && (shen_empty$question$_js(V1474[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), V1473), V1474[1]), V1474[2][1])(V1475)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help"])));});});});});
}
shen_intprolog_help;

function shen_intprolog_help_help(V1476) {
  if (V1476 == undefined) return shen_intprolog_help_help;
  return (function lambda1547(V1477) {return (V1477 == undefined) ? lambda1547 : new Shen_tco_obj(function() {return (function lambda1546(V1478) {return (V1478 == undefined) ? lambda1546 : new Shen_tco_obj(function() {return (function lambda1545(V1479) {return (V1479 == undefined) ? lambda1545 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1477))) ? (shen_tail_call(shen_get_fn_js(V1476), V1479)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V1478)(V1479));});}))) : ((shen_is_type_js(V1477, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), shen_tail_call(shen_get_fn_js(V1476), V1477[1])), V1477[2]), V1478)(V1479)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help_help"]))));});});});});});});
}
shen_intprolog_help_help;

function shen_call_rest(V1482) {
  if (V1482 == undefined) return shen_call_rest;
  return (function lambda1548(V1483) {return (V1483 == undefined) ? lambda1548 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1482))) ? true : (((shen_is_type_js(V1482, shen_type_cons) && (shen_is_type_js(V1482[1], shen_type_cons) && shen_is_type_js(V1482[1][2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_call_rest), [shen_type_cons, [shen_type_cons, shen_tail_call(V1482[1][1], V1482[1][2][1]), V1482[1][2][2]], V1482[2]])(V1483)) : (((shen_is_type_js(V1482, shen_type_cons) && (shen_is_type_js(V1482[1], shen_type_cons) && (shen_empty$question$_js(V1482[1][2]))))) ? (shen_tail_call(V1482[1][1], V1483)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V1482[2])(V1483));});}))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_rest"])))));});});
}
shen_call_rest;

function shen_start_new_prolog_process() {return ((function(IncrementProcessCounter) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_initialise_prolog)(IncrementProcessCounter));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"])))))
;}
shen_start_new_prolog_process;

function shen_insert_prolog_variables(V1484) {
  if (V1484 == undefined) return shen_insert_prolog_variables;
  return (function lambda1549(V1485) {return (V1485 == undefined) ? lambda1549 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V1484), shen_tail_call(shen_get_fn_js(shen_flatten), V1484))(V1485));});});
}
shen_insert_prolog_variables;

function shen_insert_prolog_variables_help(V1490) {
  if (V1490 == undefined) return shen_insert_prolog_variables_help;
  return (function lambda1551(V1491) {return (V1491 == undefined) ? lambda1551 : new Shen_tco_obj(function() {return (function lambda1550(V1492) {return (V1492 == undefined) ? lambda1550 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1491))) ? V1490 : (((shen_is_type_js(V1491, shen_type_cons) && shen_tail_call(shen_variable$question$, V1491[1]))) ? ((function(V) {return new Shen_tco_obj(function() {return ((function(XV$slash$Y) {return new Shen_tco_obj(function() {return ((function(Z_Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), XV$slash$Y), Z_Y)(V1492));});})(shen_tail_call(shen_tail_call(shen_remove, V1491[1]), V1491[2])))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V), V1491[1]), V1490)))
;});})(shen_tail_call(shen_get_fn_js(shen_newpv), V1492)))
 : ((shen_is_type_js(V1491, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V1490), V1491[2])(V1492)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_prolog_variables_help"])))));});});});});
}
shen_insert_prolog_variables_help;

function shen_initialise_prolog(V1493) {
  if (V1493 == undefined) return shen_initialise_prolog;
  return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(Counter) {return new Shen_tco_obj(function() {return V1493;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1493, 1)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1493, shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fillvector), shen_tail_call(shen_vector, 10)), 1), 11), [shen_type_symbol, "shen__null_"]))))
;
}
shen_initialise_prolog;

