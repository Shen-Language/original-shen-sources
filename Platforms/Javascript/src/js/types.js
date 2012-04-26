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

function declare(V1651) {
  if (V1651 == undefined) return declare;
  return (function lambda1773(V1652) {return (V1652 == undefined) ? lambda1773 : new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return ((function(Variancy) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return ((function(F$asterisk$) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return ((function(AUM$_instruction) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ((function(Eval) {return new Shen_tco_obj(function() {return V1651;});})(shen_tail_call(shen_eval_without_macros, ShenDef)))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, F$asterisk$, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), AUM$_instruction)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aum), Clause), Parameters)))
;});})([shen_type_cons, [shen_type_cons, F$asterisk$, [shen_type_cons, [shen_type_symbol, "X"], []]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "unify$excl$"], [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, Type, []]]], []], []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), 1)))
;});})(shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "shen_type_signature_of_"]), V1651)))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1652)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variancy_test), V1651), V1652);}, function(E) {return [shen_type_symbol, "shen_skip"];})))
;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1651), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"])))))
;});});
}
declare;

function shen_variancy_test(V1653) {
  if (V1653 == undefined) return shen_variancy_test;
  return (function lambda1774(V1654) {return (V1654 == undefined) ? lambda1774 : new Shen_tco_obj(function() {return ((function(TypeF) {return new Shen_tco_obj(function() {return ((function(Check) {return new Shen_tco_obj(function() {return [shen_type_symbol, "shen_skip"];});})(((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], TypeF);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variant$question$), TypeF), V1654)) ? [shen_type_symbol, "shen_skip"] : shen_tail_call(shen_tail_call(shen_intoutput, "warning: changing the type of ~A may create errors~%"), [shen_tuple, V1653, []])))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), V1653), [shen_type_symbol, "B"])))
;});});
}
shen_variancy_test;

function shen_variant$question$(V1663) {
  if (V1663 == undefined) return shen_variant$question$;
  return (function lambda1775(V1664) {return (V1664 == undefined) ? lambda1775 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1664, V1663);})) ? true : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V1664[1], V1663[1]);})))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), V1663[2])(V1664[2])) : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && (shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1663[1]) && shen_tail_call(shen_variable$question$, V1664[1]))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V1663[1]), V1663[2]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V1664[1]), V1664[2]))) : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1663[1], shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && shen_is_type_js(V1664[1], shen_type_cons))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_append, V1663[1]), V1663[2]))(shen_tail_call(shen_tail_call(shen_append, V1664[1]), V1664[2]))) : false))));});});
}
shen_variant$question$;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "absvector$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "and"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "append"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "apply"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "arity"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "assoc"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "boolean$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "bound$question$"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cd"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "close"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cn"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "concat"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cons$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "destroy"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "difference"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "shen_do"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "dump"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "element$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "empty$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "interror"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "error_to_string"]), [shen_type_cons, [shen_type_symbol, "exception"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "explode"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "string"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fail_if"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fix"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "format"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "out"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "freeze"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "lazy"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fst"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "gensym"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$_vector"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector_$gt$"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "get_time"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hash"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "head"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hdv"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hdstr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "shen_if"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "include"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "include_all_but"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "inferences"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "integer$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intersection"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "length"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "limit"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "load"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intmake_string"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intern"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "map"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "mapcan"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "maxinferences"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "n_$gt$string"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "nl"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "not"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "nth"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "number$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "occurrences"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "occurs_check"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "or"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intoutput"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "pos"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "pr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "out"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "print"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "profile"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "preclude"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "profile_results"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "preclude_all_but"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_byte"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "shen_in"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_file_as_bytelist"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "number"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_file_as_string"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "remove"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "reverse"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "simple_error"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "snd"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "specialise"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "spy"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "step"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "stinput"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "string$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "sum"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "number"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "str"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "string_$gt$n"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "symbol$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "systemf"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tail"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tlstr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tlv"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tc"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tc$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "thaw"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "lazy"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "track"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "trap_error"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "exception"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tuple$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "union"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "unprofile"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "untrack"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "unspecialise"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "variable$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "version"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "write_to_file"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "y_or_n$question$"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$gt$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$gt$$eq$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$$eq$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$eq$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$slash$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$asterisk$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$eq$$eq$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

