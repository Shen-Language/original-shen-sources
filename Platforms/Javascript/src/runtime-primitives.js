/* Copyright 2012 Ramil Farkhshatov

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

shen_hd = (function lambda3994(X) {return (X == undefined) ? lambda3994 : new Shen_tco_obj(function() {return X[1];});});

shen_tl = (function lambda3995(X) {return (X == undefined) ? lambda3995 : new Shen_tco_obj(function() {return X[2];});});

shen_not = (function lambda3996(X) {return (X == undefined) ? lambda3996 : new Shen_tco_obj(function() {return (!X);});});

shen_thaw = (function lambda3997(X) {return (X == undefined) ? lambda3997 : new Shen_tco_obj(function() {return (X)();});});

shen_string$question$ = (function lambda3998(X) {return (X == undefined) ? lambda3998 : new Shen_tco_obj(function() {return (typeof(X) == 'string');});});

shen_number$question$ = (function lambda3999(X) {return (X == undefined) ? lambda3999 : new Shen_tco_obj(function() {return (typeof(X) == 'number');});});

shen_symbol$question$ = (function lambda4000(X) {return (X == undefined) ? lambda4000 : new Shen_tco_obj(function() {return shen_is_type_js(X, shen_type_symbol);});});

shen_cons$question$ = (function lambda4001(X) {return (X == undefined) ? lambda4001 : new Shen_tco_obj(function() {return shen_is_type_js(X, shen_type_cons);});});

shen_vector$question$ = (function lambda4002(X) {return (X == undefined) ? lambda4002 : new Shen_tco_obj(function() {return shen_vector$question$_js(X);});});

shen_absvector$question$ = (function lambda4003(X) {return (X == undefined) ? lambda4003 : new Shen_tco_obj(function() {return shen_absvector$question$_js(X);});});

shen_value = (function lambda4004(X) {return (X == undefined) ? lambda4004 : new Shen_tco_obj(function() {return shen_tail_call(shen_value_js, X);});});

shen_intern = (function lambda4005(X) {return (X == undefined) ? lambda4005 : new Shen_tco_obj(function() {return shen_intern_js(X);});});

shen_vector = (function lambda4006(X) {return (X == undefined) ? lambda4006 : new Shen_tco_obj(function() {return shen_tail_call(shen_vector_js, X);});});

shen_read_byte = (function lambda4007(X) {return (X == undefined) ? lambda4007 : new Shen_tco_obj(function() {return shen_read_byte_js(X);});});

shen_close = (function lambda4008(X) {return (X == undefined) ? lambda4008 : new Shen_tco_obj(function() {return shen_tail_call(shen_close_js, X);});});

shen_absvector = (function lambda4009(X) {return (X == undefined) ? lambda4009 : new Shen_tco_obj(function() {return shen_tail_call(shen_absvector_js, X);});});

shen_str = (function lambda4010(X) {return (X == undefined) ? lambda4010 : new Shen_tco_obj(function() {return shen_tail_call(shen_str_js, X);});});

shen_tlstr = (function lambda4011(X) {return (X == undefined) ? lambda4011 : new Shen_tco_obj(function() {return shen_tail_call(shen_tlstr_js, X);});});

shen_n_$gt$string = (function lambda4012(X) {return (X == undefined) ? lambda4012 : new Shen_tco_obj(function() {return shen_tail_call(shen_n_$gt$string_js, X);});});

shen_empty$question$ = (function lambda4013(X) {return (X == undefined) ? lambda4013 : new Shen_tco_obj(function() {return shen_tail_call(shen_empty$question$_js, X);});});

shen_$plus$ = (function lambda4015(X) {return (X == undefined) ? lambda4015 : new Shen_tco_obj(function() {return (function lambda4014(Y) {return (Y == undefined) ? lambda4014 : new Shen_tco_obj(function() {return (X + Y);});});});});

shen__ = (function lambda4017(X) {return (X == undefined) ? lambda4017 : new Shen_tco_obj(function() {return (function lambda4016(Y) {return (Y == undefined) ? lambda4016 : new Shen_tco_obj(function() {return (X - Y);});});});});

shen_$asterisk$ = (function lambda4019(X) {return (X == undefined) ? lambda4019 : new Shen_tco_obj(function() {return (function lambda4018(Y) {return (Y == undefined) ? lambda4018 : new Shen_tco_obj(function() {return (X * Y);});});});});

shen_$slash$ = (function lambda4021(X) {return (X == undefined) ? lambda4021 : new Shen_tco_obj(function() {return (function lambda4020(Y) {return (Y == undefined) ? lambda4020 : new Shen_tco_obj(function() {return (X / Y);});});});});

shen_and = (function lambda4023(X) {return (X == undefined) ? lambda4023 : new Shen_tco_obj(function() {return (function lambda4022(Y) {return (Y == undefined) ? lambda4022 : new Shen_tco_obj(function() {return (X && Y);});});});});

shen_or = (function lambda4025(X) {return (X == undefined) ? lambda4025 : new Shen_tco_obj(function() {return (function lambda4024(Y) {return (Y == undefined) ? lambda4024 : new Shen_tco_obj(function() {return (X || Y);});});});});

shen_$eq$ = (function lambda4027(X) {return (X == undefined) ? lambda4027 : new Shen_tco_obj(function() {return (function lambda4026(Y) {return (Y == undefined) ? lambda4026 : new Shen_tco_obj(function() {return shen_equal$question$_js(X, Y);});});});});

shen_$gt$ = (function lambda4029(X) {return (X == undefined) ? lambda4029 : new Shen_tco_obj(function() {return (function lambda4028(Y) {return (Y == undefined) ? lambda4028 : new Shen_tco_obj(function() {return (X > Y);});});});});

shen_$gt$$eq$ = (function lambda4031(X) {return (X == undefined) ? lambda4031 : new Shen_tco_obj(function() {return (function lambda4030(Y) {return (Y == undefined) ? lambda4030 : new Shen_tco_obj(function() {return (X >= Y);});});});});

shen_$lt$ = (function lambda4033(X) {return (X == undefined) ? lambda4033 : new Shen_tco_obj(function() {return (function lambda4032(Y) {return (Y == undefined) ? lambda4032 : new Shen_tco_obj(function() {return (X < Y);});});});});

shen_$lt$$eq$ = (function lambda4035(X) {return (X == undefined) ? lambda4035 : new Shen_tco_obj(function() {return (function lambda4034(Y) {return (Y == undefined) ? lambda4034 : new Shen_tco_obj(function() {return (X <= Y);});});});});

shen_cons = (function lambda4037(X) {return (X == undefined) ? lambda4037 : new Shen_tco_obj(function() {return (function lambda4036(Y) {return (Y == undefined) ? lambda4036 : new Shen_tco_obj(function() {return [shen_type_cons, X, Y];});});});});

shen_set = (function lambda4039(X) {return (X == undefined) ? lambda4039 : new Shen_tco_obj(function() {return (function lambda4038(Y) {return (Y == undefined) ? lambda4038 : new Shen_tco_obj(function() {return (shen_globals[X[1]] = Y);});});});});

shen_$lt$_address = (function lambda4041(X) {return (X == undefined) ? lambda4041 : new Shen_tco_obj(function() {return (function lambda4040(Y) {return (Y == undefined) ? lambda4040 : new Shen_tco_obj(function() {return shen_absvector_ref_js(X, Y);});});});});

shen_cn = (function lambda4043(X) {return (X == undefined) ? lambda4043 : new Shen_tco_obj(function() {return (function lambda4042(Y) {return (Y == undefined) ? lambda4042 : new Shen_tco_obj(function() {return (X + Y);});});});});

shen_pos = (function lambda4045(X) {return (X == undefined) ? lambda4045 : new Shen_tco_obj(function() {return (function lambda4044(Y) {return (Y == undefined) ? lambda4044 : new Shen_tco_obj(function() {return X[Y];});});});});

shen_$at$p = (function lambda4047(X) {return (X == undefined) ? lambda4047 : new Shen_tco_obj(function() {return (function lambda4046(Y) {return (Y == undefined) ? lambda4046 : new Shen_tco_obj(function() {return [shen_tuple, X, Y];});});});});

shen_address_$gt$ = (function lambda4052(X) {return (X == undefined) ? lambda4052 : new Shen_tco_obj(function() {return (function lambda4051(Y) {return (Y == undefined) ? lambda4051 : new Shen_tco_obj(function() {return (function lambda4050(Z) {return (Z == undefined) ? lambda4050 : new Shen_tco_obj(function() {return shen_absvector_set_js(X, Y, Z);});});});});});});

function shen_string_$gt$n(X) {
	if (X == undefined)
		return shen_string_$gt$n
	return new Shen_tco_obj(function() {return shen_string_$gt$n_js(X)})
}
