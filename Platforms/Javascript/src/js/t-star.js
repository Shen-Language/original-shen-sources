function shen_typecheck(V5176) {
  if (V5176 == undefined) return shen_typecheck;
  return (function lambda1640(V5177) {return (V5177 == undefined) ? lambda1640 : new Shen_tco_obj(function() {return ((function(Curry) {return new Shen_tco_obj(function() {return ((function(ProcessN) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return ((function(Continuation) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Curry), Type), []), ProcessN)(Continuation));});})((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_return, Type), ProcessN)([shen_type_symbol, "shen_void"]));});})))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_get_fn_js(shen_curry_type), V5177))), ProcessN)))
;});})(shen_tail_call(shen_get_fn_js(shen_start_new_prolog_process))))
;});})(shen_tail_call(shen_get_fn_js(shen_curry), V5176)))
;});});
}
shen_typecheck;

function shen_curry(V5178) {
  if (V5178 == undefined) return shen_curry;
  return (((shen_is_type_js(V5178, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_special$question$), V5178[1]))) ? [shen_type_cons, V5178[1], shen_tail_call(shen_tail_call(shen_map, shen_curry), V5178[2])] : (((shen_is_type_js(V5178, shen_type_cons) && (shen_is_type_js(V5178[2], shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_extraspecial$question$), V5178[1])))) ? V5178 : (((shen_is_type_js(V5178, shen_type_cons) && (shen_is_type_js(V5178[2], shen_type_cons) && shen_is_type_js(V5178[2][2], shen_type_cons)))) ? (shen_get_fn_js(shen_curry)([shen_type_cons, [shen_type_cons, V5178[1], [shen_type_cons, V5178[2][1], []]], V5178[2][2]])) : (((shen_is_type_js(V5178, shen_type_cons) && (shen_is_type_js(V5178[2], shen_type_cons) && (shen_empty$question$_js(V5178[2][2]))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), V5178[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), V5178[2][1]), []]] : V5178))));
}
shen_curry;

function shen_special$question$(V5179) {
  if (V5179 == undefined) return shen_special$question$;
  return (shen_tail_call(shen_element$question$, V5179)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$special$asterisk$"])));
}
shen_special$question$;

function shen_extraspecial$question$(V5180) {
  if (V5180 == undefined) return shen_extraspecial$question$;
  return (shen_tail_call(shen_element$question$, V5180)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$extraspecial$asterisk$"])));
}
shen_extraspecial$question$;

function shen_normalise_type(V5181) {
  if (V5181 == undefined) return shen_normalise_type;
  return (shen_tail_call(shen_fix, shen_normalise_type_help)(V5181));
}
shen_normalise_type;

function shen_normalise_type_help(V5182) {
  if (V5182 == undefined) return shen_normalise_type_help;
  return ((shen_is_type_js(V5182, shen_type_cons)) ? (shen_get_fn_js(shen_normalise_X)(shen_tail_call(shen_tail_call(shen_map, shen_normalise_type_help), V5182))) : (shen_get_fn_js(shen_normalise_X)(V5182)));
}
shen_normalise_type_help;

function shen_normalise_X(V5183) {
  if (V5183 == undefined) return shen_normalise_X;
  return ((function(Val) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(Val))) ? V5183 : Val[2]);});})(shen_tail_call(shen_tail_call(shen_assoc, V5183), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"]))))
;
}
shen_normalise_X;

function shen_t$asterisk$(V5184) {
  if (V5184 == undefined) return shen_t$asterisk$;
  return (function lambda1643(V5185) {return (V5185 == undefined) ? lambda1643 : new Shen_tco_obj(function() {return (function lambda1642(V5186) {return (V5186 == undefined) ? lambda1642 : new Shen_tco_obj(function() {return (function lambda1641(V5187) {return (V5187 == undefined) ? lambda1641 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Hyps) {return new Shen_tco_obj(function() {return shen_tail_call((function(Datatypes) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show), V5184), Hyps), V5186), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Datatypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V5186)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), V5184), V5185), Datatypes), V5186)(V5187));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5186))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5186))
 : Case);});}), shen_tail_call((function(V5171) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5171, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5172) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5172, shen_type_cons)) ? shen_tail_call((function(V5173) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V5173);})) ? shen_tail_call((function(V5174) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5174, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5175) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5175))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5186), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5185), V5186)(V5187));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5174[2]), V5186))
;});}), V5174[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5172[2]), V5186))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5172[1]), V5186))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5171[2]), V5186))
;});}), V5171[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5184), V5186))
)
 : Case);});}), shen_tail_call((function(Error) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_maxinfexceeded$question$))), V5186), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), shen_tail_call(shen_get_fn_js(shen_errormaxinfs))), V5186)(V5187));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5186))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});
}
shen_t$asterisk$;

function shen_maxinfexceeded$question$() {return (shen_tail_call(shen_inferences, [shen_type_symbol, "shen_skip"]) > shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$maxinferences$asterisk$"]));}
shen_maxinfexceeded$question$;

function shen_errormaxinfs() {return (shen_simple_error("maximum inferences exceeded~%"));}
shen_errormaxinfs;

function shen_udefs$asterisk$(V5188) {
  if (V5188 == undefined) return shen_udefs$asterisk$;
  return (function lambda1647(V5189) {return (V5189 == undefined) ? lambda1647 : new Shen_tco_obj(function() {return (function lambda1646(V5190) {return (V5190 == undefined) ? lambda1646 : new Shen_tco_obj(function() {return (function lambda1645(V5191) {return (V5191 == undefined) ? lambda1645 : new Shen_tco_obj(function() {return (function lambda1644(V5192) {return (V5192 == undefined) ? lambda1644 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V5168) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5168, shen_type_cons)) ? ((function(Ds) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), V5188), V5189), Ds), V5191)(V5192)));});})(V5168[2]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5190), V5191)))
 : Case);});})(shen_tail_call((function(V5167) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5167, shen_type_cons)) ? shen_tail_call((function(D) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_call, [shen_type_cons, D, [shen_type_cons, V5188, [shen_type_cons, V5189, []]]]), V5191), V5192));});}), V5167[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5190), V5191))
))
;});});});});});});});});
}
shen_udefs$asterisk$;

function shen_boolean_and$slash$or$question$(V5197) {
  if (V5197 == undefined) return shen_boolean_and$slash$or$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V5197);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V5197);})) ? true : false));
}
shen_boolean_and$slash$or$question$;

function shen_not_and$slash$or(V5198) {
  if (V5198 == undefined) return shen_not_and$slash$or;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V5198);})) ? [shen_type_symbol, "or"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V5198);})) ? [shen_type_symbol, "and"] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_not_and$slash$or"]))));
}
shen_not_and$slash$or;

function shen_simplify_not(V5199) {
  if (V5199 == undefined) return shen_simplify_not;
  return (((shen_is_type_js(V5199, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V5199[1]);}) && (shen_is_type_js(V5199[2], shen_type_cons) && (shen_is_type_js(V5199[2][1], shen_type_cons) && (shen_is_type_js(V5199[2][1][1], shen_type_cons) && (shen_is_type_js(V5199[2][1][1][2], shen_type_cons) && ((shen_empty$question$_js(V5199[2][1][1][2][2])) && (shen_is_type_js(V5199[2][1][2], shen_type_cons) && ((shen_empty$question$_js(V5199[2][1][2][2])) && ((shen_empty$question$_js(V5199[2][2])) && shen_tail_call(shen_get_fn_js(shen_boolean_and$slash$or$question$), V5199[2][1][1][1])))))))))))) ? [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_not_and$slash$or), V5199[2][1][1][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_simplify_not), [shen_type_cons, [shen_type_symbol, "not"], V5199[2][1][1][2]]), []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_simplify_not), [shen_type_cons, [shen_type_symbol, "not"], V5199[2][1][2]]), []]] : (((shen_is_type_js(V5199, shen_type_cons) && (shen_is_type_js(V5199[1], shen_type_cons) && (shen_is_type_js(V5199[1][2], shen_type_cons) && ((shen_empty$question$_js(V5199[1][2][2])) && (shen_is_type_js(V5199[2], shen_type_cons) && ((shen_empty$question$_js(V5199[2][2])) && shen_tail_call(shen_get_fn_js(shen_boolean_and$slash$or$question$), V5199[1][1])))))))) ? [shen_type_cons, [shen_type_cons, V5199[1][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_simplify_not), V5199[1][2][1]), []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_simplify_not), V5199[2][1]), []]] : (((shen_is_type_js(V5199, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V5199[1]);}) && (shen_is_type_js(V5199[2], shen_type_cons) && (shen_is_type_js(V5199[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V5199[2][1][1]);}) && (shen_is_type_js(V5199[2][1][2], shen_type_cons) && ((shen_empty$question$_js(V5199[2][1][2][2])) && (shen_empty$question$_js(V5199[2][2])))))))))) ? V5199[2][1][2][1] : V5199)));
}
shen_simplify_not;

function shen_get_verified_help(V5200) {
  if (V5200 == undefined) return shen_get_verified_help;
  return (((shen_is_type_js(V5200, shen_type_cons) && (shen_is_type_js(V5200[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V5200[1][1]);}) && (shen_is_type_js(V5200[1][2], shen_type_cons) && ((shen_empty$question$_js(V5200[1][2][2])) && (shen_is_type_js(V5200[2], shen_type_cons) && (shen_empty$question$_js(V5200[2][2]))))))))) ? (shen_tail_call(shen_union, [shen_type_cons, [shen_type_cons, V5200, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "verified"], []]]], []])(shen_tail_call(shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_get_verified), V5200[1][2][1])), shen_tail_call(shen_get_fn_js(shen_get_verified), V5200[2][1])))) : (((shen_is_type_js(V5200, shen_type_cons) && (shen_is_type_js(V5200[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V5200[1][1]);}) && (shen_is_type_js(V5200[1][2], shen_type_cons) && ((shen_empty$question$_js(V5200[1][2][2])) && (shen_is_type_js(V5200[2], shen_type_cons) && (shen_empty$question$_js(V5200[2][2]))))))))) ? (shen_tail_call(shen_union, [shen_type_cons, [shen_type_cons, V5200, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "verified"], []]]], []])(shen_tail_call(shen_tail_call(shen_intersection, shen_tail_call(shen_get_fn_js(shen_get_verified), V5200[1][2][1])), shen_tail_call(shen_get_fn_js(shen_get_verified), V5200[2][1])))) : [shen_type_cons, [shen_type_cons, V5200, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "verified"], []]]], []]));
}
shen_get_verified_help;

function shen_get_verified(V5201) {
  if (V5201 == undefined) return shen_get_verified;
  return (shen_get_fn_js(shen_get_verified_help)(shen_tail_call(shen_get_fn_js(shen_simplify_not), V5201)));
}
shen_get_verified;

function shen_th$asterisk$(V5202) {
  if (V5202 == undefined) return shen_th$asterisk$;
  return (function lambda1651(V5203) {return (V5203 == undefined) ? lambda1651 : new Shen_tco_obj(function() {return (function lambda1650(V5204) {return (V5204 == undefined) ? lambda1650 : new Shen_tco_obj(function() {return (function lambda1649(V5205) {return (V5205 == undefined) ? lambda1649 : new Shen_tco_obj(function() {return (function lambda1648(V5206) {return (V5206 == undefined) ? lambda1648 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Datatypes) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Datatypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), [shen_type_cons, V5202, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, V5203, []]]]), V5204), Datatypes), V5205)(V5206));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : Case);});}), shen_tail_call((function(V5161) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5161, shen_type_cons)) ? shen_tail_call((function(V5162) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_synonyms_help"], V5162);})) ? shen_tail_call((function(V5163) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V5163);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5163)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5163), [shen_type_symbol, "symbol"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5163), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5161[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5158) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5158, shen_type_cons)) ? shen_tail_call((function(V5159) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_process_datatype"], V5159);})) ? shen_tail_call((function(V5160) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V5160);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5160)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5160), [shen_type_symbol, "symbol"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5160), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5158[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5155) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5155, shen_type_cons)) ? shen_tail_call((function(V5156) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V5156);})) ? shen_tail_call((function(V5157) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5157, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(X) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_def), [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, F, X]]), V5203), V5204), V5205)(V5206));});})));});}), V5157[2])
;});}), V5157[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5155[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5155[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(NewHyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_hyps), V5204), NewHyp), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), V5202), V5203), NewHyp), V5205)(V5206));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
 : Case);});}), shen_tail_call((function(V5151) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5151, shen_type_cons)) ? shen_tail_call((function(V5152) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V5152);})) ? shen_tail_call((function(V5153) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5153))) ? shen_tail_call((function(V5154) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V5154);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5154)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5154), [shen_type_symbol, "symbol"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5154), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5206)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5151[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5151[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5146) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5146, shen_type_cons)) ? shen_tail_call((function(V5147) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V5147);})) ? shen_tail_call((function(V5148) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5148, shen_type_cons)) ? shen_tail_call((function(Var) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5149) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5149, shen_type_cons)) ? shen_tail_call((function(Val) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5150) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5150))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, Var, []]]), V5203), V5204), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Val), V5203), V5204), V5205)(V5206));});})));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5149[2]), V5205))
;});}), V5149[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5148[2]), V5205))
;});}), V5148[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5146[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5146[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5141) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5141, shen_type_cons)) ? shen_tail_call((function(V5142) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V5142);})) ? shen_tail_call((function(V5143) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5143, shen_type_cons)) ? shen_tail_call((function(P) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5144) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5144, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5145) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5145))) ? shen_tail_call((function(NewHyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), P), [shen_type_symbol, "boolean"]), V5204), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, NewHyp), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_get_verified), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), P), V5205))), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5204), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), V5203), NewHyp), V5205)(V5206));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5144[2]), V5205))
;});}), V5144[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5143[2]), V5205))
;});}), V5143[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5141[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5141[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5135) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5135, shen_type_cons)) ? shen_tail_call((function(V5136) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "input$plus$"], V5136);})) ? shen_tail_call((function(V5137) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5137, shen_type_cons)) ? shen_tail_call((function(V5138) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V5138);})) ? shen_tail_call((function(V5139) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5139, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5140) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5140))) ? shen_tail_call((function(C) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, C), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify, V5203), C), V5205)(V5206));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5139[2]), V5205))
;});}), V5139[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5137[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5137[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5135[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5135[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5130) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5130, shen_type_cons)) ? shen_tail_call((function(V5131) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "type"], V5131);})) ? shen_tail_call((function(V5132) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5132, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5133) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5133, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5134) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5134))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify, A), V5203), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205)(V5206));});})));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5133[2]), V5205))
;});}), V5133[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5132[2]), V5205))
;});}), V5132[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5130[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5130[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5117) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5117, shen_type_cons)) ? shen_tail_call((function(V5118) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "open"], V5118);})) ? shen_tail_call((function(V5119) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5119, shen_type_cons)) ? shen_tail_call((function(V5120) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "file"], V5120);})) ? shen_tail_call((function(V5121) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5121, shen_type_cons)) ? shen_tail_call((function(FileName) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5122) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5122, shen_type_cons)) ? shen_tail_call((function(Direction5048) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5123) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5123))) ? shen_tail_call((function(V5124) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5124, shen_type_cons)) ? shen_tail_call((function(V5125) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "stream"], V5125);})) ? shen_tail_call((function(V5126) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5126, shen_type_cons)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5127) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5127))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5127)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5127), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5127), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5126[2]), V5205))
;});}), V5126[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5126)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5126), [shen_type_cons, Direction, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5126), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5124[2]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5125)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5125), [shen_type_symbol, "stream"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5125), V5205),
  Result);});}), shen_tail_call((function(V5128) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5128, shen_type_cons)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5129) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5129))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5129)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5129), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5129), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5128[2]), V5205))
;});}), V5128[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5128)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5128), [shen_type_cons, Direction, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5128), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5124[2]), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5124[1]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5124)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5124), [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, Direction, []]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5124), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction5048), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5122[2]), V5205))
;});}), V5122[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5121[2]), V5205))
;});}), V5121[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5119[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5119[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5117[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5117[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5111) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5111, shen_type_cons)) ? shen_tail_call((function(V5112) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V5112);})) ? shen_tail_call((function(V5113) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5113, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5114) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5114, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5115) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5115, shen_type_cons)) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5116) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5116))) ? shen_tail_call((function(W) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, W), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Z), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), W), V5203), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, B, []]]], V5204]), V5205)(V5206));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5115[2]), V5205))
;});}), V5115[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5114[2]), V5205))
;});}), V5114[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5113[2]), V5205))
;});}), V5113[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5111[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5111[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5099) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5099, shen_type_cons)) ? shen_tail_call((function(V5100) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V5100);})) ? shen_tail_call((function(V5101) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5101, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5102) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5102, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5103) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5103))) ? shen_tail_call((function(V5104) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5104, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5105) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5105, shen_type_cons)) ? shen_tail_call((function(V5106) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V5106);})) ? shen_tail_call((function(V5107) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5107, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5108) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5108))) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5108)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5108), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5108), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5107[2]), V5205))
;});}), V5107[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5107)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5107), [shen_type_cons, B, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5107), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5105[2]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5106)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5106), [shen_type_symbol, "__$gt$"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5106), V5205),
  Result);});}), shen_tail_call((function(V5109) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5109, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5110) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5110))) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5110)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5110), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5110), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5109[2]), V5205))
;});}), V5109[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5109)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5109), [shen_type_cons, B, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5109), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5105[2]), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5105[1]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5105)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5105), [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, B, []]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5105), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5104[2]), V5205))
;});}), V5104[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5104)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5104), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, B, []]]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5104), V5205),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V5204]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5102[2]), V5205))
;});}), V5102[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5101[2]), V5205))
;});}), V5101[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5099[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5099[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5093) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5093, shen_type_cons)) ? shen_tail_call((function(V5094) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V5094);})) ? shen_tail_call((function(V5095) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5095, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5096) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5096, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5097) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5097))) ? shen_tail_call((function(V5098) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V5098);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), [shen_type_symbol, "string"]), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5098)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5098), [shen_type_symbol, "string"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5098), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), [shen_type_symbol, "string"]), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_symbol, "string"]), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5096[2]), V5205))
;});}), V5096[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5095[2]), V5205))
;});}), V5095[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5093[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5093[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5082) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5082, shen_type_cons)) ? shen_tail_call((function(V5083) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V5083);})) ? shen_tail_call((function(V5084) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5084, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5085) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5085, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5086) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5086))) ? shen_tail_call((function(V5087) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5087, shen_type_cons)) ? shen_tail_call((function(V5088) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], V5088);})) ? shen_tail_call((function(V5089) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5089, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5090) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5090))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5090)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5090), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5090), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5089[2]), V5205))
;});}), V5089[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5089)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5089), [shen_type_cons, A, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5089), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5087[2]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5088)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5088), [shen_type_symbol, "vector"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5088), V5205),
  Result);});}), shen_tail_call((function(V5091) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5091, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5092) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5092))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5092)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5092), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5092), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5091[2]), V5205))
;});}), V5091[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5091)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5091), [shen_type_cons, A, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5091), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5087[2]), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5087[1]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5087)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5087), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5087), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5085[2]), V5205))
;});}), V5085[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5084[2]), V5205))
;});}), V5084[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5082[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5082[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5070) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5070, shen_type_cons)) ? shen_tail_call((function(V5071) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V5071);})) ? shen_tail_call((function(V5072) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5072, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5073) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5073, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5074) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5074))) ? shen_tail_call((function(V5075) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5075, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5076) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5076, shen_type_cons)) ? shen_tail_call((function(V5077) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V5077);})) ? shen_tail_call((function(V5078) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5078, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5079) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5079))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5079)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5079), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5079), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5078[2]), V5205))
;});}), V5078[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5078)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5078), [shen_type_cons, B, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5078), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5076[2]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5077)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5077), [shen_type_symbol, "$asterisk$"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5077), V5205),
  Result);});}), shen_tail_call((function(V5080) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5080, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5081) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5081))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5081)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5081), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5081), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5080[2]), V5205))
;});}), V5080[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5080)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5080), [shen_type_cons, B, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5080), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5076[2]), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5076[1]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5076)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5076), [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5076), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5075[2]), V5205))
;});}), V5075[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5075)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5075), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5075), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5073[2]), V5205))
;});}), V5073[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5072[2]), V5205))
;});}), V5072[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5070[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5070[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5059) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5059, shen_type_cons)) ? shen_tail_call((function(V5060) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V5060);})) ? shen_tail_call((function(V5061) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5061, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5062) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5062, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5063) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5063))) ? shen_tail_call((function(V5064) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5064, shen_type_cons)) ? shen_tail_call((function(V5065) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V5065);})) ? shen_tail_call((function(V5066) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5066, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5067) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5067))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5067)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5067), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5067), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5066[2]), V5205))
;});}), V5066[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5066)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5066), [shen_type_cons, A, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5066), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5064[2]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5065)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5065), [shen_type_symbol, "list"]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5065), V5205),
  Result);});}), shen_tail_call((function(V5068) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5068, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5069) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5069))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5069)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5069), []), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5069), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5068[2]), V5205))
;});}), V5068[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5068)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5068), [shen_type_cons, A, []]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5068), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5064[2]), V5205))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5064[1]), V5205))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5064)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5064), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5205),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5064), V5205),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5204), V5205)(V5206));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5203), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5062[2]), V5205))
;});}), V5062[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5061[2]), V5205))
;});}), V5061[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5059[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5059[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), shen_tail_call((function(V5056) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5056, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5057) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5057, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5058) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5058))) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), F), [shen_type_cons, B, [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, V5203, []]]]), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), B), V5204), V5205)(V5206));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5057[2]), V5205))
;});}), V5057[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5056[2]), V5205))
;});}), V5056[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_by$_hypothesis), V5202), V5203), V5204), V5205), V5206)))
 : Case);});}), shen_tail_call((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_typedf$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, F), shen_tail_call(shen_get_fn_js(shen_sigf), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_call, [shen_type_cons, F, [shen_type_cons, V5203, []]]), V5205)(V5206));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
)
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_base), V5202), V5203), V5205), V5206)))
 : Case);});}), shen_tail_call((function(V5052) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5052, shen_type_cons)) ? shen_tail_call((function(V5053) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V5053);})) ? shen_tail_call((function(V5054) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5054, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5055) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5055))) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_typedf$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, F), shen_tail_call(shen_get_fn_js(shen_sigf), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5205))), V5205)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_call, [shen_type_cons, F, [shen_type_cons, V5203, []]]), V5205)(V5206));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5054[2]), V5205))
;});}), V5054[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5052[2]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5052[1]), V5205))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5202), V5205))
)
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show), [shen_type_cons, V5202, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, V5203, []]]]), V5204), V5205), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, false), V5205)(V5206));});}))))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_th$asterisk$;

function shen_t$asterisk$_hyps(V5207) {
  if (V5207 == undefined) return shen_t$asterisk$_hyps;
  return (function lambda1654(V5208) {return (V5208 == undefined) ? lambda1654 : new Shen_tco_obj(function() {return (function lambda1653(V5209) {return (V5209 == undefined) ? lambda1653 : new Shen_tco_obj(function() {return (function lambda1652(V5210) {return (V5210 == undefined) ? lambda1652 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V5047) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5047, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Hyp) {return new Shen_tco_obj(function() {return ((function(NewHyps) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), NewHyps), V5209)]), V5209)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_hyps), Hyp), NewHyps), V5209)(V5210));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5209)))
;});})(V5047[2]))
;});})(V5047[1]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5207), V5209)))
 : Case);});})(shen_tail_call((function(V5034) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5034, shen_type_cons)) ? shen_tail_call((function(V5035) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5035, shen_type_cons)) ? shen_tail_call((function(V5036) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5036, shen_type_cons)) ? shen_tail_call((function(V5037) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V5037);})) ? shen_tail_call((function(V5038) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5038, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5039) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5039, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5040) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5040))) ? shen_tail_call((function(V5041) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5041, shen_type_cons)) ? shen_tail_call((function(V5042) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V5042);})) ? shen_tail_call((function(V5043) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5043, shen_type_cons)) ? shen_tail_call((function(V5044) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V5044);})) ? shen_tail_call((function(V5045) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5045))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5034[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5045)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5045), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5045), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5034[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5043[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5044)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5044), [shen_type_symbol, "string"]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5044), V5209),
  Result);});}), shen_tail_call((function(V5046) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5046))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5034[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5046)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5046), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5046), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5034[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5043[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5043[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5041[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5041[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5035[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5039[2]), V5209))
;});}), V5039[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5038[2]), V5209))
;});}), V5038[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5036[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5036[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5035[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5034[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5207), V5209))
))
 : Case);});})(shen_tail_call((function(V5011) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5011, shen_type_cons)) ? shen_tail_call((function(V5012) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5012, shen_type_cons)) ? shen_tail_call((function(V5013) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5013, shen_type_cons)) ? shen_tail_call((function(V5014) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V5014);})) ? shen_tail_call((function(V5015) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5015, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5016) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5016, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5017) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5017))) ? shen_tail_call((function(V5018) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5018, shen_type_cons)) ? shen_tail_call((function(V5019) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V5019);})) ? shen_tail_call((function(V5020) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5020, shen_type_cons)) ? shen_tail_call((function(V5021) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5021, shen_type_cons)) ? shen_tail_call((function(V5022) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], V5022);})) ? shen_tail_call((function(V5023) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5023, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5024) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5024))) ? shen_tail_call((function(V5025) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5025))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5025)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5025), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5025), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5024)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5024), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5024), V5209),
  Result);});}), shen_tail_call((function(V5026) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5026))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5026)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5026), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5026), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5023[2]), V5209))
;});}), V5023[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5023)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5023), [shen_type_cons, A, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5023), V5209),
  Result);});}), shen_tail_call((function(V5027) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5027))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5027)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5027), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5027), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5021[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5022)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5022), [shen_type_symbol, "vector"]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5022), V5209),
  Result);});}), shen_tail_call((function(V5028) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5028, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5029) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5029))) ? shen_tail_call((function(V5030) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5030))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5030)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5030), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5030), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5029)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5029), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5029), V5209),
  Result);});}), shen_tail_call((function(V5031) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5031))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5031)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5031), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5031), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5028[2]), V5209))
;});}), V5028[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5028)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5028), [shen_type_cons, A, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5028), V5209),
  Result);});}), shen_tail_call((function(V5032) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5032))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5032)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5032), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5032), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5021[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5021[1]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5021)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5021), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5021), V5209),
  Result);});}), shen_tail_call((function(V5033) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5033))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5033)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5033), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5033), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V5011[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5020[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5018[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5018[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5012[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5016[2]), V5209))
;});}), V5016[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5015[2]), V5209))
;});}), V5015[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5013[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5013[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5012[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5011[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5207), V5209))
))
 : Case);});})(shen_tail_call((function(V4986) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4986, shen_type_cons)) ? shen_tail_call((function(V4987) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4987, shen_type_cons)) ? shen_tail_call((function(V4988) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4988, shen_type_cons)) ? shen_tail_call((function(V4989) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V4989);})) ? shen_tail_call((function(V4990) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4990, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4991) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4991, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4992) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4992))) ? shen_tail_call((function(V4993) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4993, shen_type_cons)) ? shen_tail_call((function(V4994) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4994);})) ? shen_tail_call((function(V4995) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4995, shen_type_cons)) ? shen_tail_call((function(V4996) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4996, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4997) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4997, shen_type_cons)) ? shen_tail_call((function(V4998) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V4998);})) ? shen_tail_call((function(V4999) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4999, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5000) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5000))) ? shen_tail_call((function(V5001) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5001))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5001)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5001), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5001), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5000)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5000), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5000), V5209),
  Result);});}), shen_tail_call((function(V5002) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5002))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5002)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5002), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5002), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4999[2]), V5209))
;});}), V4999[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4999)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4999), [shen_type_cons, B, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4999), V5209),
  Result);});}), shen_tail_call((function(V5003) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5003))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5003)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5003), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5003), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4997[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4998)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4998), [shen_type_symbol, "$asterisk$"]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4998), V5209),
  Result);});}), shen_tail_call((function(V5004) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V5004, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V5005) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5005))) ? shen_tail_call((function(V5006) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5006))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5006)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5006), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5006), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5005)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5005), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5005), V5209),
  Result);});}), shen_tail_call((function(V5007) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5007))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5007)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5007), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5007), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5004[2]), V5209))
;});}), V5004[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5004)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5004), [shen_type_cons, B, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5004), V5209),
  Result);});}), shen_tail_call((function(V5008) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5008))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5008)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5008), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5008), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4997[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4997[1]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4997)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4997), [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4997), V5209),
  Result);});}), shen_tail_call((function(V5009) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5009))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5009)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5009), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5009), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4996[2]), V5209))
;});}), V4996[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4996)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4996), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4996), V5209),
  Result);});}), shen_tail_call((function(V5010) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5010))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V5010)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V5010), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V5010), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V5209), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4986[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4995[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4993[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4993[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4987[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4991[2]), V5209))
;});}), V4991[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4990[2]), V5209))
;});}), V4990[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4988[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4988[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4987[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4986[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5207), V5209))
))
 : Case);});})(shen_tail_call((function(V4963) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4963, shen_type_cons)) ? shen_tail_call((function(V4964) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4964, shen_type_cons)) ? shen_tail_call((function(V4965) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4965, shen_type_cons)) ? shen_tail_call((function(V4966) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V4966);})) ? shen_tail_call((function(V4967) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4967, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4968) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4968, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4969) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4969))) ? shen_tail_call((function(V4970) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4970, shen_type_cons)) ? shen_tail_call((function(V4971) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4971);})) ? shen_tail_call((function(V4972) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4972, shen_type_cons)) ? shen_tail_call((function(V4973) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4973, shen_type_cons)) ? shen_tail_call((function(V4974) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V4974);})) ? shen_tail_call((function(V4975) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4975, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4976) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4976))) ? shen_tail_call((function(V4977) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4977))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4977)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4977), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4977), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4976)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4976), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4976), V5209),
  Result);});}), shen_tail_call((function(V4978) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4978))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4978)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4978), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4978), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4975[2]), V5209))
;});}), V4975[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4975)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4975), [shen_type_cons, A, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4975), V5209),
  Result);});}), shen_tail_call((function(V4979) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4979))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4979)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4979), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4979), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4973[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4974)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4974), [shen_type_symbol, "list"]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4974), V5209),
  Result);});}), shen_tail_call((function(V4980) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4980, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4981) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4981))) ? shen_tail_call((function(V4982) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4982))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4982)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4982), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4982), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4981)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4981), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4981), V5209),
  Result);});}), shen_tail_call((function(V4983) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4983))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4983)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4983), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4983), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4980[2]), V5209))
;});}), V4980[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4980)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4980), [shen_type_cons, A, []]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4980), V5209),
  Result);});}), shen_tail_call((function(V4984) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4984))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4984)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4984), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4984), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4973[2]), V5209))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4973[1]), V5209))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4973)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4973), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4973), V5209),
  Result);});}), shen_tail_call((function(V4985) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4985))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4985)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4985), []), V5209),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4985), V5209),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5208), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V5209), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5209), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V5209)]]), V5209), V5210));});}), V4963[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[2]), V5209))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5209))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4972[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4970[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4970[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4964[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4968[2]), V5209))
;});}), V4968[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4967[2]), V5209))
;});}), V4967[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4965[2]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4965[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4964[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4963[1]), V5209))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5207), V5209))
))
;});});});});});});
}
shen_t$asterisk$_hyps;

function shen_show(V5223) {
  if (V5223 == undefined) return shen_show;
  return (function lambda1657(V5224) {return (V5224 == undefined) ? lambda1657 : new Shen_tco_obj(function() {return (function lambda1656(V5225) {return (V5225 == undefined) ? lambda1656 : new Shen_tco_obj(function() {return (function lambda1655(V5226) {return (V5226 == undefined) ? lambda1655 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$spy$asterisk$"])) ? (shen_tail_call(shen_get_fn_js(shen_line)),
  (shen_tail_call(shen_get_fn_js(shen_show_p), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V5223), V5225)),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show_assumptions), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V5224), V5225)), 1),
  (shen_tail_call(shen_tail_call(shen_intoutput, "~%> "), []),
  (shen_tail_call(shen_get_fn_js(shen_pause_for_user), 0),
  (V5226())))))))) : (V5226()));});});});});});});
}
shen_show;

function shen_line() {return ((function(Infs) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "____________________________________________________________ ~A inference~A ~%?- ")([shen_tuple, Infs, [shen_tuple, ((shen_tail_call(function() {return shen_equal$question$_js(1, Infs);})) ? "" : "s"), []]]));});})(shen_tail_call(shen_inferences, [shen_type_symbol, "$_"])))
;}
shen_line;

function shen_show_p(V5227) {
  if (V5227 == undefined) return shen_show_p;
  return (((shen_is_type_js(V5227, shen_type_cons) && (shen_is_type_js(V5227[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V5227[2][1]);}) && (shen_is_type_js(V5227[2][2], shen_type_cons) && (shen_empty$question$_js(V5227[2][2][2]))))))) ? (shen_tail_call(shen_intoutput, "~R : ~R")([shen_tuple, V5227[1], [shen_tuple, V5227[2][2][1], []]])) : (shen_tail_call(shen_intoutput, "~R")([shen_tuple, V5227, []])));
}
shen_show_p;

function shen_show_assumptions(V5230) {
  if (V5230 == undefined) return shen_show_assumptions;
  return (function lambda1658(V5231) {return (V5231 == undefined) ? lambda1658 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5230))) ? [shen_type_symbol, "shen_skip"] : ((shen_is_type_js(V5230, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A. "), [shen_tuple, V5231, []]),
  (shen_tail_call(shen_get_fn_js(shen_show_p), V5230[1]),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_get_fn_js(shen_show_assumptions), V5230[2])((V5231 + 1)))))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_show_assumptions"]))));});});
}
shen_show_assumptions;

function shen_pause_for_user(V5236) {
  if (V5236 == undefined) return shen_pause_for_user;
  return ((function(I) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(I, "a");})) ? (shen_tail_call(shen_interror, "input aborted~%")([])) : (shen_nl(1)));});})(shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0))))
;
}
shen_pause_for_user;

function shen_typedf$question$(V5237) {
  if (V5237 == undefined) return shen_typedf$question$;
  return (shen_tail_call(shen_element$question$, V5237)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"])));
}
shen_typedf$question$;

function shen_sigf(V5238) {
  if (V5238 == undefined) return shen_sigf;
  return (shen_tail_call(shen_concat, [shen_type_symbol, "shen_type_signature_of_"])(V5238));
}
shen_sigf;

function shen_placeholder() {return (shen_gensym([shen_type_symbol, "$amp$$amp$"]));}
shen_placeholder;

function shen_base(V5239) {
  if (V5239 == undefined) return shen_base;
  return (function lambda1661(V5240) {return (V5240 == undefined) ? lambda1661 : new Shen_tco_obj(function() {return (function lambda1660(V5241) {return (V5241 == undefined) ? lambda1660 : new Shen_tco_obj(function() {return (function lambda1659(V5242) {return (V5242 == undefined) ? lambda1659 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V4954) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4954))) ? ((function(V4955) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4955, shen_type_cons)) ? ((function(V4956) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V4956);})) ? ((function(V4957) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4957, shen_type_cons)) ? ((function(A) {return new Shen_tco_obj(function() {return ((function(V4958) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4958))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (V5242())) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4958)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4958), []), V5241),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4958), V5241),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242))))
) : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4957[2]), V5241)))
;});})(V4957[1]))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4957)) ? ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4957), [shen_type_cons, A, []]), V5241),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4957), V5241),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242))))
);});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5241)))
 : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4955[2]), V5241)))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4956)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4956), [shen_type_symbol, "list"]), V5241),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4956), V5241),
  Result);});})(shen_tail_call((function(V4959) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4959, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4960) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4960))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4960)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4960), []), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4960), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4959[2]), V5241))
;});}), V4959[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4959)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4959), [shen_type_cons, A, []]), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4959), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242)))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5241))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4955[2]), V5241))
))
) : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4955[1]), V5241)))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4955)) ? ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4955), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V5241),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4955), V5241),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5242))))
);});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5241)))
 : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5240), V5241)))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)))
 : Case);});})(shen_tail_call((function(V4953) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V4953);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_is_type_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241), shen_type_symbol)), V5241), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, (!shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)))), V5241)(V5242));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4953)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4953), [shen_type_symbol, "symbol"]), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4953), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_is_type_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241), shen_type_symbol)), V5241), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, (!shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)))), V5241)(V5242));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5240), V5241))
))
 : Case);});})(shen_tail_call((function(V4952) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V4952);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)) == 'string')), V5241), V5242)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4952)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4952), [shen_type_symbol, "string"]), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4952), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)) == 'string')), V5241), V5242)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5240), V5241))
))
 : Case);});})(shen_tail_call((function(V4951) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean"], V4951);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_boolean$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241))), V5241), V5242)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4951)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4951), [shen_type_symbol, "boolean"]), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4951), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_boolean$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241))), V5241), V5242)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5240), V5241))
))
 : Case);});})(shen_tail_call((function(V4950) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number"], V4950);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)) == 'number')), V5241), V5242)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4950)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4950), [shen_type_symbol, "number"]), V5241),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4950), V5241),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5239), V5241)) == 'number')), V5241), V5242)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5240), V5241))
))
;});});});});});});
}
shen_base;

function shen_placeholder$question$(V5243) {
  if (V5243 == undefined) return shen_placeholder$question$;
  return (shen_is_type_js(V5243, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_placeholder_help$question$), shen_tail_call(shen_str, V5243)));
}
shen_placeholder$question$;

function shen_placeholder_help$question$(V5250) {
  if (V5250 == undefined) return shen_placeholder_help$question$;
  return (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V5250) && (shen_tail_call(function() {return shen_equal$question$_js("&", V5250[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V5250)) && shen_tail_call(function() {return shen_equal$question$_js("&", shen_tail_call(shen_tlstr, V5250)[0]);}))))) ? true : false);
}
shen_placeholder_help$question$;

function shen_by$_hypothesis(V5251) {
  if (V5251 == undefined) return shen_by$_hypothesis;
  return (function lambda1665(V5252) {return (V5252 == undefined) ? lambda1665 : new Shen_tco_obj(function() {return (function lambda1664(V5253) {return (V5253 == undefined) ? lambda1664 : new Shen_tco_obj(function() {return (function lambda1663(V5254) {return (V5254 == undefined) ? lambda1663 : new Shen_tco_obj(function() {return (function lambda1662(V5255) {return (V5255 == undefined) ? lambda1662 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V4947) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4947, shen_type_cons)) ? ((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_by$_hypothesis), V5251), V5252), Hyp), V5254)(V5255)));});})(V4947[2]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5253), V5254)))
 : Case);});})(shen_tail_call((function(V4941) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4941, shen_type_cons)) ? shen_tail_call((function(V4942) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4942, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4943) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4943, shen_type_cons)) ? shen_tail_call((function(V4944) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4944);})) ? shen_tail_call((function(V4945) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4945, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4946) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4946))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_identical, V5251), Y), V5254), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V5252), B), V5254)(V5255));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4945[2]), V5254))
;});}), V4945[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4943[2]), V5254))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4943[1]), V5254))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4942[2]), V5254))
;});}), V4942[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4941[1]), V5254))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5253), V5254))
))
;});});});});});});});});
}
shen_by$_hypothesis;

function shen_t$asterisk$_def(V5256) {
  if (V5256 == undefined) return shen_t$asterisk$_def;
  return (function lambda1669(V5257) {return (V5257 == undefined) ? lambda1669 : new Shen_tco_obj(function() {return (function lambda1668(V5258) {return (V5258 == undefined) ? lambda1668 : new Shen_tco_obj(function() {return (function lambda1667(V5259) {return (V5259 == undefined) ? lambda1667 : new Shen_tco_obj(function() {return (function lambda1666(V5260) {return (V5260 == undefined) ? lambda1666 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(V4935) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4935, shen_type_cons)) ? shen_tail_call((function(V4936) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V4936);})) ? shen_tail_call((function(V4937) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4937, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(Error) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig$plus$Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(Vars) {return new Shen_tco_obj(function() {return shen_tail_call((function(Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig$amp$$amp$) {return new Shen_tco_obj(function() {return shen_tail_call((function(Declare) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig$plus$Rules), shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, shen_$lt$sig$plus$rules$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5259)), [])), V5259), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V5259), shen_fail_obj);})) ? shen_tail_call(shen_get_fn_js(shen_errordef), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), F), V5259)) : [shen_type_symbol, "shen_skip"])), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V5259)[1]), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Rules), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V5259)[2]), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Vars), shen_tail_call(shen_get_fn_js(shen_extract$_vars), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V5259))), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig$amp$$amp$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V5259)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Vars), V5259))), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rules), Rules), Sig$amp$$amp$), 1), F), [shen_type_cons, [shen_type_cons, F, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, Sig$amp$$amp$, []]]], V5258]), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Declare), shen_tail_call(shen_tail_call(declare, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), F), V5259)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V5259))), V5259)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V5257), Sig), V5259)(V5260));});})));});})));});})));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5259))
;});}), V4937[2])
;});}), V4937[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4935[2]), V5259))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4935[1]), V5259))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5256), V5259))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_t$asterisk$_def;

function shen_$lt$sig$plus$rules$gt$(V5265) {
  if (V5265 == undefined) return shen_$lt$sig$plus$rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$trules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$signature$gt$), shen_tail_call(shen_snd, Parse$_$lt$trules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trules$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), V5265))
))
;
}
shen_$lt$sig$plus$rules$gt$;

function shen_placeholders(V5270) {
  if (V5270 == undefined) return shen_placeholders;
  return (function lambda1671(V5271) {return (V5271 == undefined) ? lambda1671 : new Shen_tco_obj(function() {return ((shen_is_type_js(V5270, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1670(Z) {return (Z == undefined) ? lambda1670 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_placeholders), Z)(V5271));});}))(V5270)) : ((shen_tail_call(shen_tail_call(shen_element$question$, V5270), V5271)) ? (shen_tail_call(shen_concat, [shen_type_symbol, "$amp$$amp$"])(V5270)) : V5270));});});
}
shen_placeholders;

function shen_$lt$trules$gt$(V5276) {
  if (V5276 == undefined) return shen_$lt$trules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$trule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trule$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$trule$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trule$gt$), V5276))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$trule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$trules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$trule$gt$), shen_tail_call(shen_snd, Parse$_$lt$trules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trules$gt$), Parse$_$lt$trule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trule$gt$), V5276))
))
;
}
shen_$lt$trules$gt$;

function shen_$lt$trule$gt$(V5281) {
  if (V5281 == undefined) return shen_$lt$trule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? shen_tail_call((function(Parse$_$lt$arrow$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$arrow$gt$);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call((function(Parse$_$lt$guard$question$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$question$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$question$$gt$)), shen_tail_call((function(Vars) {return new Shen_tco_obj(function() {return shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(Action) {return new Shen_tco_obj(function() {return shen_tail_call((function(Guard) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_form_rule), Patterns), shen_tail_call(shen_snd, Parse$_$lt$arrow$gt$)), Action), Guard);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$guard$question$$gt$))), Vars))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))), Vars))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), Vars))
;});}), shen_tail_call(shen_get_fn_js(shen_extract$_vars), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)))
) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$question$$gt$), Parse$_$lt$action$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), Parse$_$lt$arrow$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$arrow$gt$), Parse$_$lt$patterns$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V5281))
))
;
}
shen_$lt$trule$gt$;

function shen_form_rule(V5282) {
  if (V5282 == undefined) return shen_form_rule;
  return (function lambda1674(V5283) {return (V5283 == undefined) ? lambda1674 : new Shen_tco_obj(function() {return (function lambda1673(V5284) {return (V5284 == undefined) ? lambda1673 : new Shen_tco_obj(function() {return (function lambda1672(V5285) {return (V5285 == undefined) ? lambda1672 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_forward"], V5283);})) ? [shen_type_cons, V5282, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V5285, [shen_type_symbol, "shen_skip"]);})) ? V5284 : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, V5285, [shen_type_cons, V5284, []]]]), []]] : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_backward"], V5283);}) && (shen_is_type_js(V5284, shen_type_cons) && (shen_is_type_js(V5284[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail_if"], V5284[1][1]);}) && (shen_is_type_js(V5284[1][2], shen_type_cons) && ((shen_empty$question$_js(V5284[1][2][2])) && (shen_is_type_js(V5284[2], shen_type_cons) && (shen_empty$question$_js(V5284[2][2])))))))))) ? [shen_type_cons, V5282, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V5285, [shen_type_symbol, "shen_skip"]);})) ? [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, V5284[1][2][1], V5284[2]], []]], V5284[2]]] : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V5285, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, V5284[1][2][1], V5284[2]], []]], []]], V5284[2]]]), []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_backward"], V5283);})) ? [shen_type_cons, V5282, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V5285, [shen_type_symbol, "shen_skip"]);})) ? [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, V5284, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]], []]], [shen_type_cons, V5284, []]]] : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V5285, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, V5284, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]], []]], []]], [shen_type_cons, V5284, []]]]), []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_form_rule"])))));});});});});});});
}
shen_form_rule;

function shen_$lt$guard$question$$gt$(V5290) {
  if (V5290 == undefined) return shen_$lt$guard$question$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V5290))
))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V5290), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, V5290)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V5290)[2]), shen_tail_call(shen_snd, V5290))))
 : shen_fail_obj)))
;
}
shen_$lt$guard$question$$gt$;

function shen_$lt$arrow$gt$(V5295) {
  if (V5295 == undefined) return shen_$lt$arrow$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V5295), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, V5295)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V5295)[2]), shen_tail_call(shen_snd, V5295)))), [shen_type_symbol, "shen_backward"]) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V5295), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, V5295)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V5295)[2]), shen_tail_call(shen_snd, V5295)))), [shen_type_symbol, "shen_forward"]) : shen_fail_obj)))
;
}
shen_$lt$arrow$gt$;

function shen_errordef(V5296) {
  if (V5296 == undefined) return shen_errordef;
  return (shen_tail_call(shen_interror, "syntax error in ~A~%")([shen_tuple, V5296, []]));
}
shen_errordef;

function shen_t$asterisk$_rules(V5297) {
  if (V5297 == undefined) return shen_t$asterisk$_rules;
  return (function lambda1680(V5298) {return (V5298 == undefined) ? lambda1680 : new Shen_tco_obj(function() {return (function lambda1679(V5299) {return (V5299 == undefined) ? lambda1679 : new Shen_tco_obj(function() {return (function lambda1678(V5300) {return (V5300 == undefined) ? lambda1678 : new Shen_tco_obj(function() {return (function lambda1677(V5301) {return (V5301 == undefined) ? lambda1677 : new Shen_tco_obj(function() {return (function lambda1676(V5302) {return (V5302 == undefined) ? lambda1676 : new Shen_tco_obj(function() {return (function lambda1675(V5303) {return (V5303 == undefined) ? lambda1675 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V4931) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4931, shen_type_cons)) ? shen_tail_call((function(Rule) {return new Shen_tco_obj(function() {return shen_tail_call((function(Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(M) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rule), Rule), V5298), V5299), V5300), V5301), V5302), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5302)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, M), (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5299), V5302) + 1)), V5302)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rules), Rules), V5298), M), V5300), V5301), V5302)(V5303));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5302))
;});}), V4931[2])
;});}), V4931[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5297), V5302))
 : Case);});}), shen_tail_call((function(V4930) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4930))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5303)) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5297), V5302))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});});});});});
}
shen_t$asterisk$_rules;

function shen_t$asterisk$_rule(V5304) {
  if (V5304 == undefined) return shen_t$asterisk$_rule;
  return (function lambda1686(V5305) {return (V5305 == undefined) ? lambda1686 : new Shen_tco_obj(function() {return (function lambda1685(V5306) {return (V5306 == undefined) ? lambda1685 : new Shen_tco_obj(function() {return (function lambda1684(V5307) {return (V5307 == undefined) ? lambda1684 : new Shen_tco_obj(function() {return (function lambda1683(V5308) {return (V5308 == undefined) ? lambda1683 : new Shen_tco_obj(function() {return (function lambda1682(V5309) {return (V5309 == undefined) ? lambda1682 : new Shen_tco_obj(function() {return (function lambda1681(V5310) {return (V5310 == undefined) ? lambda1681 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Error) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_type_insecure_rule_error_message), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5306), V5309)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5307), V5309))), V5309)(V5310)));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5309)))
 : Case);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_ruleh), V5304), V5305), V5308), V5309), V5310))))
;});});});});});});});});});});});});
}
shen_t$asterisk$_rule;

function shen_t$asterisk$_ruleh(V5311) {
  if (V5311 == undefined) return shen_t$asterisk$_ruleh;
  return (function lambda1690(V5312) {return (V5312 == undefined) ? lambda1690 : new Shen_tco_obj(function() {return (function lambda1689(V5313) {return (V5313 == undefined) ? lambda1689 : new Shen_tco_obj(function() {return (function lambda1688(V5314) {return (V5314 == undefined) ? lambda1688 : new Shen_tco_obj(function() {return (function lambda1687(V5315) {return (V5315 == undefined) ? lambda1687 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(V4917) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4917, shen_type_cons)) ? shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4918) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4918, shen_type_cons)) ? shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4919) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4919))) ? shen_tail_call((function(NewHyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(AllHyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), V5312), NewHyp), B), V5314), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5314)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_conc), NewHyp), V5313), AllHyp), V5314)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5314)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Result), B), AllHyp), V5314)(V5315));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5314))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5314))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5314))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4918[2]), V5314))
;});}), V4918[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4917[2]), V5314))
;});}), V4917[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5311), V5314))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_t$asterisk$_ruleh;

function shen_type_insecure_rule_error_message(V5316) {
  if (V5316 == undefined) return shen_type_insecure_rule_error_message;
  return (function lambda1691(V5317) {return (V5317 == undefined) ? lambda1691 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "type error in rule ~A of ~A~%")([shen_tuple, V5316, [shen_tuple, V5317, []]]));});});
}
shen_type_insecure_rule_error_message;

function shen_t$asterisk$_patterns(V5318) {
  if (V5318 == undefined) return shen_t$asterisk$_patterns;
  return (function lambda1696(V5319) {return (V5319 == undefined) ? lambda1696 : new Shen_tco_obj(function() {return (function lambda1695(V5320) {return (V5320 == undefined) ? lambda1695 : new Shen_tco_obj(function() {return (function lambda1694(V5321) {return (V5321 == undefined) ? lambda1694 : new Shen_tco_obj(function() {return (function lambda1693(V5322) {return (V5322 == undefined) ? lambda1693 : new Shen_tco_obj(function() {return (function lambda1692(V5323) {return (V5323 == undefined) ? lambda1692 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V4900) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4900, shen_type_cons)) ? shen_tail_call((function(Pattern4892) {return new Shen_tco_obj(function() {return shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4901) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4901, shen_type_cons)) ? shen_tail_call((function(A4893) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4902) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4902, shen_type_cons)) ? shen_tail_call((function(V4903) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V4903);})) ? shen_tail_call((function(V4904) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4904, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4905) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4905))) ? shen_tail_call((function(V4906) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4906, shen_type_cons)) ? shen_tail_call((function(V4907) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4907, shen_type_cons)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4908) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4908, shen_type_cons)) ? shen_tail_call((function(V4909) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V4909);})) ? shen_tail_call((function(V4910) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4910, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4911) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4911))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4911)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4911), []), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4911), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4910[2]), V5322))
;});}), V4910[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4910)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4910), [shen_type_cons, A, []]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4910), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4908[2]), V5322))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4909)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4909), [shen_type_symbol, "$colon$"]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4909), V5322),
  Result);});}), shen_tail_call((function(V4912) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4912, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V4913) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4913))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4913)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4913), []), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4913), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4912[2]), V5322))
;});}), V4912[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4912)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4912), [shen_type_cons, A, []]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4912), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4908[2]), V5322))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4908[1]), V5322))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4908)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4908), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4908), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4907[2]), V5322))
;});}), V4907[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4907)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4907), [shen_type_cons, Pattern, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4907), V5322),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), V4906[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4906[1]), V5322))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4906)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4906), [shen_type_cons, [shen_type_cons, Pattern, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], Hyp]), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4906), V5322),
  Result);});}), shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A4893), V5322), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern4892), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5322)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V5321), V5322)(V5323));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5322))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5320), V5322))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4904[2]), V5322))
;});}), V4904[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4902[2]), V5322))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4902[1]), V5322))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V4901[2]), V5322))
;});}), V4901[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5319), V5322))
;});}), V4900[2])
;});}), V4900[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5318), V5322))
 : Case);});}), shen_tail_call((function(V4898) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4898))) ? shen_tail_call((function(V4899) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4899))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V5321), V5319), V5322), V5323)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4899)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4899), []), V5322),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4899), V5322),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V5321), V5319), V5322), V5323)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5320), V5322))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5318), V5322))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});});});
}
shen_t$asterisk$_patterns;

function shen_t$asterisk$_assume(V5324) {
  if (V5324 == undefined) return shen_t$asterisk$_assume;
  return (function lambda1699(V5325) {return (V5325 == undefined) ? lambda1699 : new Shen_tco_obj(function() {return (function lambda1698(V5326) {return (V5326 == undefined) ? lambda1698 : new Shen_tco_obj(function() {return (function lambda1697(V5327) {return (V5327 == undefined) ? lambda1697 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V4890) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4890))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5327)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V4890)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V4890), []), V5326),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V4890), V5326),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V5327)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5325), V5326))
 : Case);});}), shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5324), V5326))), V5326), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5325), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5324), V5326), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5326), []]]], []]), V5326)(V5327));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5326))
)
 : Case);});}), shen_tail_call((function(V4889) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4889, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(A1) {return new Shen_tco_obj(function() {return shen_tail_call((function(A2) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V5326), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), X), A1), V5326)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Y), A2), V5326)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5325), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A1), V5326)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A2), V5326))), V5326)(V5327));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5326))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V5326))
;});}), V4889[2])
;});}), V4889[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5324), V5326))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});
}
shen_t$asterisk$_assume;

function shen_conc(V5328) {
  if (V5328 == undefined) return shen_conc;
  return (function lambda1703(V5329) {return (V5329 == undefined) ? lambda1703 : new Shen_tco_obj(function() {return (function lambda1702(V5330) {return (V5330 == undefined) ? lambda1702 : new Shen_tco_obj(function() {return (function lambda1701(V5331) {return (V5331 == undefined) ? lambda1701 : new Shen_tco_obj(function() {return (function lambda1700(V5332) {return (V5332 == undefined) ? lambda1700 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V4886) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V4886, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return ((function(Z) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5330), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V5331), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Z), V5331)]), V5331)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_conc), Y), V5329), Z), V5331)(V5332));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5331)))
;});})(V4886[2]))
;});})(V4886[1]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5328), V5331)))
 : Case);});})(shen_tail_call((function(V4885) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4885))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5330), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5329), V5331)), V5331), V5332)) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5328), V5331))
))
;});});});});});});});});
}
shen_conc;

function shen_findallhelp(V5333) {
  if (V5333 == undefined) return shen_findallhelp;
  return (function lambda1708(V5334) {return (V5334 == undefined) ? lambda1708 : new Shen_tco_obj(function() {return (function lambda1707(V5335) {return (V5335 == undefined) ? lambda1707 : new Shen_tco_obj(function() {return (function lambda1706(V5336) {return (V5336 == undefined) ? lambda1706 : new Shen_tco_obj(function() {return (function lambda1705(V5337) {return (V5337 == undefined) ? lambda1705 : new Shen_tco_obj(function() {return (function lambda1704(V5338) {return (V5338 == undefined) ? lambda1704 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V5335), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V5336), V5337))), V5337)(V5338))) : Case);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_call, V5334), V5337), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_remember), V5336), V5333), V5337)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, false), V5337)(V5338));});})));});})))))
;});});});});});});});});});});
}
shen_findallhelp;

function shen_remember(V5339) {
  if (V5339 == undefined) return shen_remember;
  return (function lambda1711(V5340) {return (V5340 == undefined) ? lambda1711 : new Shen_tco_obj(function() {return (function lambda1710(V5341) {return (V5341 == undefined) ? lambda1710 : new Shen_tco_obj(function() {return (function lambda1709(V5342) {return (V5342 == undefined) ? lambda1709 : new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, B), (shen_globals[shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V5339), V5341)[1]] = [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V5340), V5341), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V5339), V5341))])), V5341)(V5342)));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5341)))
;});});});});});});
}
shen_remember;

function shen_findall(V5343) {
  if (V5343 == undefined) return shen_findall;
  return (function lambda1715(V5344) {return (V5344 == undefined) ? lambda1715 : new Shen_tco_obj(function() {return (function lambda1714(V5345) {return (V5345 == undefined) ? lambda1714 : new Shen_tco_obj(function() {return (function lambda1713(V5346) {return (V5346 == undefined) ? lambda1713 : new Shen_tco_obj(function() {return (function lambda1712(V5347) {return (V5347 == undefined) ? lambda1712 : new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, A), shen_tail_call(shen_gensym, [shen_type_symbol, "shen_a"])), V5346)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, B), (shen_globals[shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V5346)[1]] = [])), V5346)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_findallhelp), V5343), V5344), V5345), A), V5346)(V5347));});})));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5346)))
;});})(shen_tail_call(shen_get_fn_js(shen_newpv), V5346)))
;});});});});});});});});
}
shen_findall;

