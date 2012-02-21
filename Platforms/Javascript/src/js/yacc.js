function shen_yacc(V5543) {
  if (V5543 == undefined) return shen_yacc;
  return (((shen_is_type_js(V5543, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V5543[1]);}) && shen_is_type_js(V5543[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V5543[2][1])(V5543[2][2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_yacc"])));
}
shen_yacc;

function shen_yacc_$gt$shen(V5544) {
  if (V5544 == undefined) return shen_yacc_$gt$shen;
  return (function lambda1734(V5545) {return (V5545 == undefined) ? lambda1734 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V5544, shen_tail_call(shen_get_fn_js(shen_yacc$_cases), shen_tail_call(shen_tail_call(shen_map, shen_cc$_body), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V5545), [])))]];});});
}
shen_yacc_$gt$shen;

function shen_yacc$_cases(V5546) {
  if (V5546 == undefined) return shen_yacc$_cases;
  return (shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1735(Case) {return (Case == undefined) ? lambda1735 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "Stream"], [shen_type_cons, [shen_type_symbol, "$lt$_"], [shen_type_cons, Case, []]]];});})), V5546))([shen_type_cons, [shen_type_symbol, "$_"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]]));
}
shen_yacc$_cases;

function shen_first$_n(V5551) {
  if (V5551 == undefined) return shen_first$_n;
  return (function lambda1736(V5552) {return (V5552 == undefined) ? lambda1736 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V5551);})) ? [] : (((shen_empty$question$_js(V5552))) ? [] : ((shen_is_type_js(V5552, shen_type_cons)) ? [shen_type_cons, V5552[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_first$_n), (V5551 - 1)), V5552[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_first$_n"])))));});});
}
shen_first$_n;

function shen_split$_cc$_rules(V5553) {
  if (V5553 == undefined) return shen_split$_cc$_rules;
  return (function lambda1737(V5554) {return (V5554 == undefined) ? lambda1737 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V5553)) && (shen_empty$question$_js(V5554)))) ? [] : (((shen_empty$question$_js(V5553))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V5554)), []), []] : (((shen_is_type_js(V5553, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$sc$"], V5553[1]);}))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V5554)), []), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V5553[2]), [])] : ((shen_is_type_js(V5553, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V5553[2])([shen_type_cons, V5553[1], V5554])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rules"]))))));});});
}
shen_split$_cc$_rules;

function shen_split$_cc$_rule(V5555) {
  if (V5555 == undefined) return shen_split$_cc$_rule;
  return (function lambda1739(V5556) {return (V5556 == undefined) ? lambda1739 : new Shen_tco_obj(function() {return (((shen_is_type_js(V5555, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V5555[1]);}) && (shen_is_type_js(V5555[2], shen_type_cons) && (shen_empty$question$_js(V5555[2][2])))))) ? [shen_type_cons, shen_tail_call(shen_reverse, V5556), V5555[2]] : (((shen_is_type_js(V5555, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V5555[1]);}))) ? [shen_type_cons, shen_tail_call(shen_reverse, V5556), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V5555[2]), []]] : (((shen_empty$question$_js(V5555))) ? (shen_tail_call(shen_tail_call(shen_intoutput, "warning: "), []),
  (shen_tail_call(shen_tail_call(shen_map, (function lambda1738(X) {return (X == undefined) ? lambda1738 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~A ")([shen_tuple, X, []]));});})), shen_tail_call(shen_reverse, V5556)),
  (shen_tail_call(shen_tail_call(shen_intoutput, "has no semantics.~%"), []),
  (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), [shen_type_cons, [shen_type_symbol, "$colon$$eq$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), shen_tail_call(shen_reverse, V5556)), []]])(V5556))))) : ((shen_is_type_js(V5555, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), V5555[2])([shen_type_cons, V5555[1], V5556])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rule"]))))));});});
}
shen_split$_cc$_rule;

function shen_default$_semantics(V5557) {
  if (V5557 == undefined) return shen_default$_semantics;
  return (((shen_empty$question$_js(V5557))) ? [] : (((shen_is_type_js(V5557, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V5557[1]))) ? ((function(PS) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5557[2]))) ? PS : [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, PS, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V5557[2]), []]]]);});})([shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V5557[1]), []]]))
 : ((shen_is_type_js(V5557, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, V5557[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V5557[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_default$_semantics"])))));
}
shen_default$_semantics;

function shen_cc$_body(V5558) {
  if (V5558 == undefined) return shen_cc$_body;
  return (((shen_is_type_js(V5558, shen_type_cons) && (shen_is_type_js(V5558[2], shen_type_cons) && (shen_empty$question$_js(V5558[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5558[1]), [shen_type_symbol, "Stream"])(V5558[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cc$_body"])));
}
shen_cc$_body;

function shen_syntax(V5571) {
  if (V5571 == undefined) return shen_syntax;
  return (function lambda1741(V5572) {return (V5572 == undefined) ? lambda1741 : new Shen_tco_obj(function() {return (function lambda1740(V5573) {return (V5573 == undefined) ? lambda1740 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5571))) ? [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5572, []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_semantics), V5573), []]]] : (((shen_is_type_js(V5571, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V5571[1]))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_recursive$_descent), V5571), V5572)(V5573)) : (((shen_is_type_js(V5571, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_terminal$question$), V5571[1]))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_check$_stream), V5571), V5572)(V5573)) : (((shen_is_type_js(V5571, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_jump$_stream$question$), V5571[1]))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_jump$_stream), V5571), V5572)(V5573)) : (((shen_is_type_js(V5571, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_list$_stream$question$), V5571[1]))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_list$_stream), shen_tail_call(shen_get_fn_js(shen_decons), V5571[1])), V5571[2]), V5572)(V5573)) : ((shen_is_type_js(V5571, shen_type_cons)) ? (shen_tail_call(shen_interror, "~A is not legal syntax~%")([shen_tuple, V5571[1], []])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_syntax"]))))))));});});});});
}
shen_syntax;

function shen_list$_stream$question$(V5582) {
  if (V5582 == undefined) return shen_list$_stream$question$;
  return ((shen_is_type_js(V5582, shen_type_cons)) ? true : false);
}
shen_list$_stream$question$;

function shen_decons(V5583) {
  if (V5583 == undefined) return shen_decons;
  return (((shen_is_type_js(V5583, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V5583[1]);}) && (shen_is_type_js(V5583[2], shen_type_cons) && (shen_is_type_js(V5583[2][2], shen_type_cons) && (shen_empty$question$_js(V5583[2][2][2]))))))) ? [shen_type_cons, V5583[2][1], shen_tail_call(shen_get_fn_js(shen_decons), V5583[2][2][1])] : V5583);
}
shen_decons;

function shen_list$_stream(V5584) {
  if (V5584 == undefined) return shen_list$_stream;
  return (function lambda1744(V5585) {return (V5585 == undefined) ? lambda1744 : new Shen_tco_obj(function() {return (function lambda1743(V5586) {return (V5586 == undefined) ? lambda1743 : new Shen_tco_obj(function() {return (function lambda1742(V5587) {return (V5587 == undefined) ? lambda1742 : new Shen_tco_obj(function() {return ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})([shen_type_cons, [shen_type_symbol, "shen_snd_or_fail"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5584), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5586, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V5586, []]], []]]]), [shen_type_cons, [shen_type_symbol, "shen_leave$excl$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5585), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5586, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V5586, []]], []]]]), V5587), []]]), []]]))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5586, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5586, []]], []]], []]], []]]]))
;});});});});});});
}
shen_list$_stream;

function shen_snd_or_fail(V5594) {
  if (V5594 == undefined) return shen_snd_or_fail;
  return ((shen_is_type_js(V5594, shen_tuple)) ? (shen_snd(V5594)) : shen_fail_obj);
}
shen_snd_or_fail;

function shen_grammar$_symbol$question$(V5595) {
  if (V5595 == undefined) return shen_grammar$_symbol$question$;
  return (shen_is_type_js(V5595, shen_type_symbol) && shen_tail_call((function(Cs) {return new Shen_tco_obj(function() {return (shen_tail_call(function() {return shen_equal$question$_js(Cs[1], "<");}) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_reverse, Cs)[1], ">");}));});}), shen_tail_call(shen_explode, V5595))
);
}
shen_grammar$_symbol$question$;

function shen_recursive$_descent(V5596) {
  if (V5596 == undefined) return shen_recursive$_descent;
  return (function lambda1746(V5597) {return (V5597 == undefined) ? lambda1746 : new Shen_tco_obj(function() {return (function lambda1745(V5598) {return (V5598 == undefined) ? lambda1745 : new Shen_tco_obj(function() {return ((shen_is_type_js(V5596, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V5596[1]), [shen_type_cons, Test, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V5596[1]), []]]], []]], [shen_type_cons, Action, [shen_type_cons, Else, []]]]], []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5596[2]), shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V5596[1])), V5598)))
;});})([shen_type_cons, V5596[1], [shen_type_cons, V5597, []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursive$_descent"])));});});});});
}
shen_recursive$_descent;

function shen_terminal$question$(V5607) {
  if (V5607 == undefined) return shen_terminal$question$;
  return ((shen_is_type_js(V5607, shen_type_cons)) ? false : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V5607);})) ? false : true));
}
shen_terminal$question$;

function shen_jump$_stream$question$(V5612) {
  if (V5612 == undefined) return shen_jump$_stream$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V5612);})) ? true : false);
}
shen_jump$_stream$question$;

function shen_check$_stream(V5613) {
  if (V5613 == undefined) return shen_check$_stream;
  return (function lambda1748(V5614) {return (V5614 == undefined) ? lambda1748 : new Shen_tco_obj(function() {return (function lambda1747(V5615) {return (V5615 == undefined) ? lambda1747 : new Shen_tco_obj(function() {return ((shen_is_type_js(V5613, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5613[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5614, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V5614, []]], []]]]), V5615)))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5614, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V5613[1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5614, []]], []]], []]]], []]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_check$_stream"])));});});});});
}
shen_check$_stream;

function shen_reassemble(V5617) {
  if (V5617 == undefined) return shen_reassemble;
  return (function lambda1749(V5618) {return (V5618 == undefined) ? lambda1749 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V5618, shen_fail_obj);})) ? V5618 : [shen_tuple, V5617, V5618]);});});
}
shen_reassemble;

function shen_jump$_stream(V5619) {
  if (V5619 == undefined) return shen_jump$_stream;
  return (function lambda1751(V5620) {return (V5620 == undefined) ? lambda1751 : new Shen_tco_obj(function() {return (function lambda1750(V5621) {return (V5621 == undefined) ? lambda1750 : new Shen_tco_obj(function() {return ((shen_is_type_js(V5619, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V5619[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5620, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V5620, []]], []]]]), V5621)))
;});})([shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V5620, []]], []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_jump$_stream"])));});});});});
}
shen_jump$_stream;

function shen_semantics(V5622) {
  if (V5622 == undefined) return shen_semantics;
  return (((shen_is_type_js(V5622, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_leave$excl$"], V5622[1]);}) && (shen_is_type_js(V5622[2], shen_type_cons) && (shen_empty$question$_js(V5622[2][2])))))) ? V5622[2][1] : (((shen_empty$question$_js(V5622))) ? [] : ((shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V5622)) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V5622), []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_o_"], V5622);})) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V5622);})) ? [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_s_"], V5622);})) ? [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_is_type_js(V5622, shen_type_cons)) ? (shen_tail_call(shen_map, shen_semantics)(V5622)) : V5622)))))));
}
shen_semantics;

function shen_fail() {return [shen_type_symbol, "fail$excl$"];}
shen_fail;

