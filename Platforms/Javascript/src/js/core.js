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

function shen_shen_$gt$kl(V363) {
  if (V363 == undefined) return shen_shen_$gt$kl;
  return (function lambda1396(V364) {return (V364 == undefined) ? lambda1396 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_compile, (function lambda1394(V365) {return (V365 == undefined) ? lambda1394 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$define$gt$)(V365));});})), [shen_type_cons, V363, V364])((function lambda1395(X) {return (X == undefined) ? lambda1395 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_shen_syntax_error), V363)(X));});})));});});
}
shen_shen_$gt$kl;

function shen_shen_syntax_error(V366) {
  if (V366 == undefined) return shen_shen_syntax_error;
  return (function lambda1397(V367) {return (V367 == undefined) ? lambda1397 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "syntax error in ~A here:~%~% ~A~%")([shen_tuple, V366, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V367), []]]));});});
}
shen_shen_syntax_error;

function shen_$lt$define$gt$(V368) {
  if (V368 == undefined) return shen_$lt$define$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V368))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V368))
))
;
}
shen_$lt$define$gt$;

function shen_$lt$name$gt$(V369) {
  if (V369 == undefined) return shen_$lt$name$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V369), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V369)[2]), shen_tail_call(shen_snd, V369)))), (((shen_is_type_js(shen_tail_call(shen_fst, V369)[1], shen_type_symbol) && (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), shen_tail_call(shen_fst, V369)[1])))) ? shen_tail_call(shen_fst, V369)[1] : shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate functor.~%"), [shen_tuple, shen_tail_call(shen_fst, V369)[1], []]))) : shen_fail_obj)))
;
}
shen_$lt$name$gt$;

function shen_sysfunc$question$(V370) {
  if (V370 == undefined) return shen_sysfunc$question$;
  return (shen_tail_call(shen_element$question$, V370)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$system$asterisk$"])));
}
shen_sysfunc$question$;

function shen_$lt$signature$gt$(V371) {
  if (V371 == undefined) return shen_$lt$signature$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V371), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceopen$"], shen_tail_call(shen_fst, V371)[1]);}))) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceclose$"], shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))) : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V371)[2]), shen_tail_call(shen_snd, V371))))
 : shen_fail_obj)))
;
}
shen_$lt$signature$gt$;

function shen_curry_type(V374) {
  if (V374 == undefined) return shen_curry_type;
  return (((shen_is_type_js(V374, shen_type_cons) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V374[2][1]);}) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_is_type_js(V374[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V374[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V374[1], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, V374[2][2], []]]])) : (((shen_is_type_js(V374, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V374[1]);}) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_empty$question$_js(V374[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry_type), V374[2][1]), []]] : (((shen_is_type_js(V374, shen_type_cons) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V374[2][1]);}) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_is_type_js(V374[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V374[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V374[1], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, V374[2][2], []]]])) : ((shen_is_type_js(V374, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1398(V375) {return (V375 == undefined) ? lambda1398 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_curry_type)(V375));});}))(V374)) : V374))));
}
shen_curry_type;

function shen_$lt$signature_help$gt$(V376) {
  if (V376 == undefined) return shen_$lt$signature_help$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V376))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V376), shen_type_cons)) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V376)[1]), [shen_type_cons, [shen_type_symbol, "$cbraceopen$"], [shen_type_cons, [shen_type_symbol, "$cbraceclose$"], []]])) ? shen_fail_obj : [shen_type_cons, shen_tail_call(shen_fst, V376)[1], shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V376)[2]), shen_tail_call(shen_snd, V376))))
 : shen_fail_obj)))
;
}
shen_$lt$signature_help$gt$;

function shen_$lt$rules$gt$(V377) {
  if (V377 == undefined) return shen_$lt$rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rule$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V377))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V377))
))
;
}
shen_$lt$rules$gt$;

function shen_$lt$rule$gt$(V378) {
  if (V378 == undefined) return shen_$lt$rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
;
}
shen_$lt$rule$gt$;

function shen_fail$_if(V379) {
  if (V379 == undefined) return shen_fail$_if;
  return (function lambda1399(V380) {return (V380 == undefined) ? lambda1399 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(V379), V380)) ? shen_fail_obj : V380);});});
}
shen_fail$_if;

function shen_succeeds$question$(V385) {
  if (V385 == undefined) return shen_succeeds$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V385, shen_fail_obj);})) ? false : true);
}
shen_succeeds$question$;

function shen_$lt$patterns$gt$(V386) {
  if (V386 == undefined) return shen_$lt$patterns$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V386))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), Parse$_$lt$pattern$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V386))
))
;
}
shen_$lt$patterns$gt$;

function shen_$lt$pattern$gt$(V387) {
  if (V387 == undefined) return shen_$lt$pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$simple$_pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$simple$_pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$simple$_pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$simple$_pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$simple$_pattern$gt$), V387))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), ((shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate constructor~%"), [shen_tuple, shen_tail_call(shen_fst, V387)[1], []]) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(0, shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))))), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]])) : shen_fail_obj) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$pattern$gt$;

function shen_$lt$simple$_pattern$gt$(V388) {
  if (V388 == undefined) return shen_$lt$simple$_pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V388), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V388)[2]), shen_tail_call(shen_snd, V388)))), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V388)[1]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$_"], []]])) ? shen_fail_obj : shen_tail_call(shen_fst, V388)[1])) : shen_fail_obj)))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V388), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V388)[2]), shen_tail_call(shen_snd, V388)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V388)[1], [shen_type_symbol, "$_"]);})) ? shen_tail_call(shen_gensym, [shen_type_symbol, "X"]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$simple$_pattern$gt$;

function shen_$lt$pattern1$gt$(V389) {
  if (V389 == undefined) return shen_$lt$pattern1$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V389))
))
;
}
shen_$lt$pattern1$gt$;

function shen_$lt$pattern2$gt$(V390) {
  if (V390 == undefined) return shen_$lt$pattern2$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V390))
))
;
}
shen_$lt$pattern2$gt$;

function shen_$lt$action$gt$(V391) {
  if (V391 == undefined) return shen_$lt$action$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V391), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V391)[2]), shen_tail_call(shen_snd, V391)))), shen_tail_call(shen_fst, V391)[1]) : shen_fail_obj)))
;
}
shen_$lt$action$gt$;

function shen_$lt$guard$gt$(V392) {
  if (V392 == undefined) return shen_$lt$guard$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V392), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V392)[2]), shen_tail_call(shen_snd, V392)))), shen_tail_call(shen_fst, V392)[1]) : shen_fail_obj)))
;
}
shen_$lt$guard$gt$;

function shen_compile$_to$_machine$_code(V393) {
  if (V393 == undefined) return shen_compile$_to$_machine$_code;
  return (function lambda1400(V394) {return (V394 == undefined) ? lambda1400 : new Shen_tco_obj(function() {return ((function(Lambda$plus$) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return KL;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_record_source), V393), KL)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_kl), V393), Lambda$plus$)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_lambda$plus$), V393), V394)))
;});});
}
shen_compile$_to$_machine$_code;

function shen_record_source(V397) {
  if (V397 == undefined) return shen_record_source;
  return (function lambda1401(V398) {return (V398 == undefined) ? lambda1401 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V397), [shen_type_symbol, "shen_source"]), V398)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_record_source;

function shen_compile$_to$_lambda$plus$(V399) {
  if (V399 == undefined) return shen_compile$_to$_lambda$plus$;
  return (function lambda1405(V400) {return (V400 == undefined) ? lambda1405 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Abstractions) {return new Shen_tco_obj(function() {return ((function(Applications) {return new Shen_tco_obj(function() {return [shen_type_cons, Variables, [shen_type_cons, Applications, []]];});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1404(X) {return (X == undefined) ? lambda1404 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_application$_build), Variables)(X));});})), Abstractions)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1403(V401) {return (V401 == undefined) ? lambda1403 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_abstract$_rule)(V401));});})), Linear)))
;});})(shen_tail_call(shen_tail_call(shen_map, [shen_type_symbol, "shen_linearise"]), V400)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1402(Rule) {return (Rule == undefined) ? lambda1402 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_check), V399)(Rule));});})), V400)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck), V399), V400)))
;});});
}
shen_compile$_to$_lambda$plus$;

function shen_free$_variable$_check(V402) {
  if (V402 == undefined) return shen_free$_variable$_check;
  return (function lambda1406(V403) {return (V403 == undefined) ? lambda1406 : new Shen_tco_obj(function() {return (((shen_is_type_js(V403, shen_type_cons) && (shen_is_type_js(V403[2], shen_type_cons) && (shen_empty$question$_js(V403[2][2]))))) ? ((function(Bound) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_warnings), V402)(Free));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), Bound), V403[2][1])))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V403[1])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_free$_variable$_check"])));});});
}
shen_free$_variable$_check;

function shen_extract$_vars(V404) {
  if (V404 == undefined) return shen_extract$_vars;
  return ((shen_tail_call(shen_variable$question$, V404)) ? [shen_type_cons, V404, []] : ((shen_is_type_js(V404, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V404[1]))(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V404[2]))) : []));
}
shen_extract$_vars;

function shen_extract$_free$_vars(V413) {
  if (V413 == undefined) return shen_extract$_free$_vars;
  return (function lambda1407(V414) {return (V414 == undefined) ? lambda1407 : new Shen_tco_obj(function() {return (((shen_tail_call(shen_variable$question$, V414) && (!shen_tail_call(shen_tail_call(shen_element$question$, V414), V413)))) ? [shen_type_cons, V414, []] : (((shen_is_type_js(V414, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V414[1]);}) && (shen_is_type_js(V414[2], shen_type_cons) && (shen_is_type_js(V414[2][2], shen_type_cons) && (shen_empty$question$_js(V414[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V414[2][1], V413])(V414[2][2][1])) : (((shen_is_type_js(V414, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V414[1]);}) && (shen_is_type_js(V414[2], shen_type_cons) && (shen_is_type_js(V414[2][2], shen_type_cons) && (shen_is_type_js(V414[2][2][2], shen_type_cons) && (shen_empty$question$_js(V414[2][2][2][2])))))))) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[2][2][1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V414[2][1], V413]), V414[2][2][2][1]))) : ((shen_is_type_js(V414, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[2]))) : []))));});});
}
shen_extract$_free$_vars;

function shen_free$_variable$_warnings(V417) {
  if (V417 == undefined) return shen_free$_variable$_warnings;
  return (function lambda1408(V418) {return (V418 == undefined) ? lambda1408 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V418))) ? [shen_type_symbol, "$_"] : ((function(Warning) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_list$_variables)(V418));});})(shen_tail_call(shen_tail_call(shen_intoutput, "~%The following variables are free in ~A: "), [shen_tuple, V417, []])))
);});});
}
shen_free$_variable$_warnings;

function shen_list$_variables(V419) {
  if (V419 == undefined) return shen_list$_variables;
  return (((shen_is_type_js(V419, shen_type_cons) && (shen_empty$question$_js(V419[2])))) ? (shen_tail_call(shen_intoutput, "~A~%")([shen_tuple, V419[1], []])) : ((shen_is_type_js(V419, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A, "), [shen_tuple, V419[1], []]),
  (shen_get_fn_js(shen_list$_variables)(V419[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_list$_variables"]))));
}
shen_list$_variables;

function shen_linearise(V420) {
  if (V420 == undefined) return shen_linearise;
  return (((shen_is_type_js(V420, shen_type_cons) && (shen_is_type_js(V420[2], shen_type_cons) && (shen_empty$question$_js(V420[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), shen_tail_call(shen_get_fn_js(shen_flatten), V420[1])), V420[1])(V420[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise"])));
}
shen_linearise;

function shen_flatten(V421) {
  if (V421 == undefined) return shen_flatten;
  return (((shen_empty$question$_js(V421))) ? [] : ((shen_is_type_js(V421, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_flatten), V421[1]))(shen_tail_call(shen_get_fn_js(shen_flatten), V421[2]))) : [shen_type_cons, V421, []]));
}
shen_flatten;

function shen_linearise$_help(V422) {
  if (V422 == undefined) return shen_linearise$_help;
  return (function lambda1410(V423) {return (V423 == undefined) ? lambda1410 : new Shen_tco_obj(function() {return (function lambda1409(V424) {return (V424 == undefined) ? lambda1409 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V422))) ? [shen_type_cons, V423, [shen_type_cons, V424, []]] : ((shen_is_type_js(V422, shen_type_cons)) ? (((shen_tail_call(shen_variable$question$, V422[1]) && shen_tail_call(shen_tail_call(shen_element$question$, V422[1]), V422[2]))) ? ((function(Var) {return new Shen_tco_obj(function() {return ((function(NewAction) {return new Shen_tco_obj(function() {return ((function(NewPatts) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V422[2]), NewPatts)(NewAction));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V422[1]), Var), V423)))
;});})([shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V422[1], [shen_type_cons, Var, []]]], [shen_type_cons, V424, []]]]))
;});})(shen_tail_call(shen_gensym, V422[1])))
 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V422[2]), V423)(V424))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise$_help"]))));});});});});
}
shen_linearise$_help;

function shen_linearise$_X(V433) {
  if (V433 == undefined) return shen_linearise$_X;
  return (function lambda1412(V434) {return (V434 == undefined) ? lambda1412 : new Shen_tco_obj(function() {return (function lambda1411(V435) {return (V435 == undefined) ? lambda1411 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V435, V433);})) ? V434 : ((shen_is_type_js(V435, shen_type_cons)) ? ((function(L) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(L, V435[1]);})) ? [shen_type_cons, V435[1], shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V433), V434), V435[2])] : [shen_type_cons, L, V435[2]]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V433), V434), V435[1])))
 : V435));});});});});
}
shen_linearise$_X;

function shen_aritycheck(V437) {
  if (V437 == undefined) return shen_aritycheck;
  return (function lambda1413(V438) {return (V438 == undefined) ? lambda1413 : new Shen_tco_obj(function() {return (((shen_is_type_js(V438, shen_type_cons) && (shen_is_type_js(V438[1], shen_type_cons) && (shen_is_type_js(V438[1][2], shen_type_cons) && ((shen_empty$question$_js(V438[1][2][2])) && (shen_empty$question$_js(V438[2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), V438[1][2][1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck_name), V437), shen_tail_call(shen_arity, V437))(shen_tail_call(shen_length, V438[1][1])))) : (((shen_is_type_js(V438, shen_type_cons) && (shen_is_type_js(V438[1], shen_type_cons) && (shen_is_type_js(V438[1][2], shen_type_cons) && ((shen_empty$question$_js(V438[1][2][2])) && (shen_is_type_js(V438[2], shen_type_cons) && (shen_is_type_js(V438[2][1], shen_type_cons) && (shen_is_type_js(V438[2][1][2], shen_type_cons) && (shen_empty$question$_js(V438[2][1][2][2])))))))))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V438[1][1]), shen_tail_call(shen_length, V438[2][1][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), [shen_type_symbol, "Action"]),
  (shen_tail_call(shen_get_fn_js(shen_aritycheck), V437)(V438[2]))) : (shen_tail_call(shen_interror, "arity error in ~A~%")([shen_tuple, V437, []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aritycheck"]))));});});
}
shen_aritycheck;

function shen_aritycheck_name(V447) {
  if (V447 == undefined) return shen_aritycheck_name;
  return (function lambda1415(V448) {return (V448 == undefined) ? lambda1415 : new Shen_tco_obj(function() {return (function lambda1414(V449) {return (V449 == undefined) ? lambda1414 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V448);})) ? V449 : ((shen_tail_call(function() {return shen_equal$question$_js(V449, V448);})) ? V449 : (shen_tail_call(shen_tail_call(shen_intoutput, "~%warning: changing the arity of ~A can cause errors.~%"), [shen_tuple, V447, []]),
  V449)));});});});});
}
shen_aritycheck_name;

function shen_aritycheck_action(V455) {
  if (V455 == undefined) return shen_aritycheck_action;
  return ((shen_is_type_js(V455, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aah), V455[1]), V455[2]),
  (shen_tail_call(shen_map, (function lambda1416(V456) {return (V456 == undefined) ? lambda1416 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_aritycheck_action)(V456));});}))(V455))) : [shen_type_symbol, "shen_skip"]);
}
shen_aritycheck_action;

function shen_aah(V457) {
  if (V457 == undefined) return shen_aah;
  return (function lambda1417(V458) {return (V458 == undefined) ? lambda1417 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Len) {return new Shen_tco_obj(function() {return ((((Arity > -1) && (Len > Arity))) ? (shen_tail_call(shen_intoutput, "warning: ~A might not like ~A argument~A.~%")([shen_tuple, V457, [shen_tuple, Len, [shen_tuple, (((Len > 1)) ? "s" : ""), []]]])) : [shen_type_symbol, "shen_skip"]);});})(shen_tail_call(shen_length, V458)))
;});})(shen_tail_call(shen_arity, V457)))
;});});
}
shen_aah;

function shen_abstract$_rule(V459) {
  if (V459 == undefined) return shen_abstract$_rule;
  return (((shen_is_type_js(V459, shen_type_cons) && (shen_is_type_js(V459[2], shen_type_cons) && (shen_empty$question$_js(V459[2][2]))))) ? (shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V459[1])(V459[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstract$_rule"])));
}
shen_abstract$_rule;

function shen_abstraction$_build(V460) {
  if (V460 == undefined) return shen_abstraction$_build;
  return (function lambda1418(V461) {return (V461 == undefined) ? lambda1418 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V460))) ? V461 : ((shen_is_type_js(V460, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V460[1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V460[2]), V461), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstraction$_build"]))));});});
}
shen_abstraction$_build;

function shen_parameters(V462) {
  if (V462 == undefined) return shen_parameters;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V462);})) ? [] : [shen_type_cons, shen_tail_call(shen_gensym, [shen_type_symbol, "V"]), shen_tail_call(shen_get_fn_js(shen_parameters), (V462 - 1))]);
}
shen_parameters;

function shen_application$_build(V463) {
  if (V463 == undefined) return shen_application$_build;
  return (function lambda1419(V464) {return (V464 == undefined) ? lambda1419 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V463))) ? V464 : ((shen_is_type_js(V463, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_application$_build), V463[2])([shen_type_cons, V464, [shen_type_cons, V463[1], []]])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_application$_build"]))));});});
}
shen_application$_build;

function shen_compile$_to$_kl(V465) {
  if (V465 == undefined) return shen_compile$_to$_kl;
  return (function lambda1421(V466) {return (V466 == undefined) ? lambda1421 : new Shen_tco_obj(function() {return (((shen_is_type_js(V466, shen_type_cons) && (shen_is_type_js(V466[2], shen_type_cons) && (shen_empty$question$_js(V466[2][2]))))) ? ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Reduce) {return new Shen_tco_obj(function() {return ((function(CondExpression) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return KL;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V465, [shen_type_cons, V466[1], [shen_type_cons, CondExpression, []]]]]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_cond_expression), V465), V466[1]), Reduce)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1420(V467) {return (V467 == undefined) ? lambda1420 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce)(V467));});})), V466[2][1])))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_store_arity), V465), shen_tail_call(shen_length, V466[1]))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compile$_to$_kl"])));});});
}
shen_compile$_to$_kl;

function shen_store_arity(V470) {
  if (V470 == undefined) return shen_store_arity;
  return (function lambda1422(V471) {return (V471 == undefined) ? lambda1422 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V470), [shen_type_symbol, "arity"]), V471)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_store_arity;

function shen_reduce(V472) {
  if (V472 == undefined) return shen_reduce;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = []),
  ((function(Result) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_tests"], shen_tail_call(shen_reverse, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"]))], [shen_type_cons, Result, []]];});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V472)))
);
}
shen_reduce;

function shen_reduce$_help(V473) {
  if (V473 == undefined) return shen_reduce$_help;
  return (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "cons$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "tuple$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$vector$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hdv"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlv"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$string$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, V473[2][1], [shen_type_cons, 0, []]]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlstr"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), [shen_type_cons, [shen_type_symbol, "$at$s"], V473[1][2][1][2]]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && ((shen_empty$question$_js(V473[2][2])) && (!shen_tail_call(shen_variable$question$, V473[1][2][1]))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V473[1][2][1], V473[2]]]),
  (shen_get_fn_js(shen_reduce$_help)(V473[1][2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2])))))))))) ? (shen_get_fn_js(shen_reduce$_help)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V473[1]);}) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_is_type_js(V473[2][2], shen_type_cons) && (shen_empty$question$_js(V473[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), V473[2][1]),
  (shen_get_fn_js(shen_reduce$_help)(V473[2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))) ? ((function(Z) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V473[1], Z);})) ? V473 : (shen_get_fn_js(shen_reduce$_help)([shen_type_cons, Z, V473[2]])));});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V473[1])))
 : V473))))))));
}
shen_reduce$_help;

function shen_$plus$string$question$(V474) {
  if (V474 == undefined) return shen_$plus$string$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V474);})) ? false : (typeof(V474) == 'string'));
}
shen_$plus$string$question$;

function shen_$plus$vector(V475) {
  if (V475 == undefined) return shen_$plus$vector;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V475, shen_tail_call(shen_vector, 0));})) ? false : shen_vector$question$_js(V475));
}
shen_$plus$vector;

function shen_ebr(V484) {
  if (V484 == undefined) return shen_ebr;
  return (function lambda1424(V485) {return (V485 == undefined) ? lambda1424 : new Shen_tco_obj(function() {return (function lambda1423(V486) {return (V486 == undefined) ? lambda1423 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V486, V485);})) ? V484 : (((shen_is_type_js(V486, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V486[1]);}) && (shen_is_type_js(V486[2], shen_type_cons) && (shen_is_type_js(V486[2][2], shen_type_cons) && ((shen_empty$question$_js(V486[2][2][2])) && (shen_tail_call(shen_tail_call(shen_occurrences, V485), V486[2][1]) > 0))))))) ? V486 : (((shen_is_type_js(V486, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V486[1]);}) && (shen_is_type_js(V486[2], shen_type_cons) && (shen_is_type_js(V486[2][2], shen_type_cons) && (shen_is_type_js(V486[2][2][2], shen_type_cons) && ((shen_empty$question$_js(V486[2][2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V486[2][1], V485);})))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V486[2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V486[2][1]), V486[2][2][1]), V486[2][2][2]]]] : ((shen_is_type_js(V486, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V485), V486[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V485), V486[2])] : V486))));});});});});
}
shen_ebr;

function shen_add$_test(V489) {
  if (V489 == undefined) return shen_add$_test;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = [shen_type_cons, V489, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"])]);
}
shen_add$_test;

function shen_cond_expression(V490) {
  if (V490 == undefined) return shen_cond_expression;
  return (function lambda1426(V491) {return (V491 == undefined) ? lambda1426 : new Shen_tco_obj(function() {return (function lambda1425(V492) {return (V492 == undefined) ? lambda1425 : new Shen_tco_obj(function() {return ((function(Err) {return new Shen_tco_obj(function() {return ((function(Cases) {return new Shen_tco_obj(function() {return ((function(EncodeChoices) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cond_form)(EncodeChoices));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), Cases), V490)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V492), Err)))
;});})(shen_tail_call(shen_get_fn_js(shen_err_condition), V490)))
;});});});});
}
shen_cond_expression;

function shen_cond_form(V495) {
  if (V495 == undefined) return shen_cond_form;
  return (((shen_is_type_js(V495, shen_type_cons) && (shen_is_type_js(V495[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V495[1][1]);}) && (shen_is_type_js(V495[1][2], shen_type_cons) && (shen_empty$question$_js(V495[1][2][2]))))))) ? V495[1][2][1] : [shen_type_cons, [shen_type_symbol, "cond"], V495]);
}
shen_cond_form;

function shen_encode_choices(V498) {
  if (V498 == undefined) return shen_encode_choices;
  return (function lambda1427(V499) {return (V499 == undefined) ? lambda1427 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V498))) ? [] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V498[1][1]);}) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && ((shen_empty$question$_js(V498[1][2][2])) && (shen_empty$question$_js(V498[2])))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V499, []]] : [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V499, []]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V498[1][1]);}) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && (shen_empty$question$_js(V498[1][2][2]))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && (shen_empty$question$_js(V498[1][2][2])))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Freeze"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)), []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V498[1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_empty$question$_js(V498[1][2][2])))))) ? [shen_type_cons, V498[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_encode_choices"])))))));});});
}
shen_encode_choices;

function shen_case_form(V504) {
  if (V504 == undefined) return shen_case_form;
  return (function lambda1428(V505) {return (V505 == undefined) ? lambda1428 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V504))) ? [shen_type_cons, V505, []] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && ((shen_empty$question$_js(V504[1][1][2])) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_is_type_js(V504[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V504[1][2][1][1]);}) && (shen_is_type_js(V504[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V504[1][2][1][2][2])) && (shen_empty$question$_js(V504[1][2][2]))))))))))))) ? [shen_type_cons, [shen_type_cons, true, V504[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V504[2]), V505)] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && ((shen_empty$question$_js(V504[1][1][2])) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_empty$question$_js(V504[1][2][2]))))))))) ? [shen_type_cons, [shen_type_cons, true, V504[1][2]], []] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_empty$question$_js(V504[1][2][2])))))))) ? [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V504[1][1][2]), V504[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V504[2]), V505)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_case_form"]))))));});});
}
shen_case_form;

function shen_embed_and(V506) {
  if (V506 == undefined) return shen_embed_and;
  return (((shen_is_type_js(V506, shen_type_cons) && (shen_empty$question$_js(V506[2])))) ? V506[1] : ((shen_is_type_js(V506, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V506[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V506[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_embed_and"]))));
}
shen_embed_and;

function shen_err_condition(V507) {
  if (V507 == undefined) return shen_err_condition;
  return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V507, []]], []]] : [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V507, []]], []]]);
}
shen_err_condition;

function shen_sys_error(V508) {
  if (V508 == undefined) return shen_sys_error;
  return (shen_tail_call(shen_interror, "system function ~A: unexpected argument~%")([shen_tuple, V508, []]));
}
shen_sys_error;

