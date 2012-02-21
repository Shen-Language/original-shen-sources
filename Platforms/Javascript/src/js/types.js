function declare(V5478) {
  if (V5478 == undefined) return declare;
  return (function lambda1716(V5479) {return (V5479 == undefined) ? lambda1716 : new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return ((function(Variancy) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return ((function(F$asterisk$) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return ((function(AUM$_instruction) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ((function(Eval) {return new Shen_tco_obj(function() {return V5478;});})(shen_tail_call(shen_eval_without_macros, ShenDef)))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, F$asterisk$, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), AUM$_instruction)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aum), Clause), Parameters)))
;});})([shen_type_cons, [shen_type_cons, F$asterisk$, [shen_type_cons, [shen_type_symbol, "X"], []]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "unify$excl$"], [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, Type, []]]], []], []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), 1)))
;});})(shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "shen_type_signature_of_"]), V5478)))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), V5479)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variancy_test), V5478), V5479);}, function(E) {return [shen_type_symbol, "shen_skip"];})))
;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V5478), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"])))))
;});});
}
declare;

function shen_variancy_test(V5480) {
  if (V5480 == undefined) return shen_variancy_test;
  return (function lambda1717(V5481) {return (V5481 == undefined) ? lambda1717 : new Shen_tco_obj(function() {return ((function(TypeF) {return new Shen_tco_obj(function() {return ((function(Check) {return new Shen_tco_obj(function() {return [shen_type_symbol, "shen_skip"];});})(((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], TypeF);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variant$question$), TypeF), V5481)) ? [shen_type_symbol, "shen_skip"] : shen_tail_call(shen_tail_call(shen_intoutput, "warning: changing the type of ~A may create errors~%"), [shen_tuple, V5480, []])))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), V5480), [shen_type_symbol, "B"])))
;});});
}
shen_variancy_test;

function shen_variant$question$(V5490) {
  if (V5490 == undefined) return shen_variant$question$;
  return (function lambda1718(V5491) {return (V5491 == undefined) ? lambda1718 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V5491, V5490);})) ? true : (((shen_is_type_js(V5490, shen_type_cons) && (shen_is_type_js(V5491, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V5491[1], V5490[1]);})))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), V5490[2])(V5491[2])) : (((shen_is_type_js(V5490, shen_type_cons) && (shen_is_type_js(V5491, shen_type_cons) && (shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5490[1]) && shen_tail_call(shen_variable$question$, V5491[1]))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V5490[1]), V5490[2]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V5491[1]), V5491[2]))) : (((shen_is_type_js(V5490, shen_type_cons) && (shen_is_type_js(V5490[1], shen_type_cons) && (shen_is_type_js(V5491, shen_type_cons) && shen_is_type_js(V5491[1], shen_type_cons))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_append, V5490[1]), V5490[2]))(shen_tail_call(shen_tail_call(shen_append, V5491[1]), V5491[2]))) : false))));});});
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

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "dump"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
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

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "stoutput"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "string$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "sum"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "number"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "str"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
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

