const originalPairs = [
  {
    "id": "pair_1",
    "filename": "vid_0_A_man_juggling_with_three_red_balls_in_a_city_stre_42.mp4",
    "caption": "A man juggling with three red balls in a city street.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMF9BX21hbl9qdWdnbGluZ193aXRoX3RocmVlX3JlZF9iYWxsc19pbl9hX2NpdHlfc3RyZV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMF9BX21hbl9qdWdnbGluZ193aXRoX3RocmVlX3JlZF9iYWxsc19pbl9hX2NpdHlfc3RyZV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_2",
    "filename": "vid_100_A_man_jumping_rope_on_a_dark_stage._His_movements__42.mp4",
    "caption": "A man jumping rope on a dark stage. His movements are fluid and energetic. Two spotlights shine down from above him.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTAwX0FfbWFuX2p1bXBpbmdfcm9wZV9vbl9hX2Rhcmtfc3RhZ2UuX0hpc19tb3ZlbWVudHNfXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTAwX0FfbWFuX2p1bXBpbmdfcm9wZV9vbl9hX2Rhcmtfc3RhZ2UuX0hpc19tb3ZlbWVudHNfXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_3",
    "filename": "vid_101_A_woman_twirls_a_hula_hoop_around_her_waist_in_a_p_42.mp4",
    "caption": "A woman twirls a hula hoop around her waist in a park during sunset. The woman, with medium-length curly black hair and a yellow tank top, stands on a grassy field surrounded by trees. As the hoop revolves around her waist, she shifts her hips rhythmically to keep it moving. The golden sunlight casts a long shadow behind her.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTAxX0Ffd29tYW5fdHdpcmxzX2FfaHVsYV9ob29wX2Fyb3VuZF9oZXJfd2Fpc3RfaW5fYV9wXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTAxX0Ffd29tYW5fdHdpcmxzX2FfaHVsYV9ob29wX2Fyb3VuZF9oZXJfd2Fpc3RfaW5fYV9wXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_4",
    "filename": "vid_102_A_man_exercises_on_a_leg_press_machine_at_a_gym._42.mp4",
    "caption": "A man exercises on a leg press machine at a gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTAyX0FfbWFuX2V4ZXJjaXNlc19vbl9hX2xlZ19wcmVzc19tYWNoaW5lX2F0X2FfZ3ltLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTAyX0FfbWFuX2V4ZXJjaXNlc19vbl9hX2xlZ19wcmVzc19tYWNoaW5lX2F0X2FfZ3ltLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_5",
    "filename": "vid_103_A_young_woman_enjoys_a_cup_of_coffee_on_a_balcony._42.mp4",
    "caption": "A young woman enjoys a cup of coffee on a balcony.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTAzX0FfeW91bmdfd29tYW5fZW5qb3lzX2FfY3VwX29mX2NvZmZlZV9vbl9hX2JhbGNvbnkuXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTAzX0FfeW91bmdfd29tYW5fZW5qb3lzX2FfY3VwX29mX2NvZmZlZV9vbl9hX2JhbGNvbnkuXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_6",
    "filename": "vid_104_A_man_energetically_bangs_on_a_drum_kit._He_holds__42.mp4",
    "caption": "A man energetically bangs on a drum kit. He holds drumsticks in both hands and bashes on the drum kit with the drumsticks.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA0X0FfbWFuX2VuZXJnZXRpY2FsbHlfYmFuZ3Nfb25fYV9kcnVtX2tpdC5fSGVfaG9sZHNfXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA0X0FfbWFuX2VuZXJnZXRpY2FsbHlfYmFuZ3Nfb25fYV9kcnVtX2tpdC5fSGVfaG9sZHNfXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_7",
    "filename": "vid_105_A_woman_performs_high_knees_on_a_beach._42.mp4",
    "caption": "A woman performs high knees on a beach.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA1X0Ffd29tYW5fcGVyZm9ybXNfaGlnaF9rbmVlc19vbl9hX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA1X0Ffd29tYW5fcGVyZm9ybXNfaGlnaF9rbmVlc19vbl9hX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_8",
    "filename": "vid_106_Aerial_tracking_camera_shot._A_white_semi-truck_dr_42.mp4",
    "caption": "Aerial tracking camera shot. A white semi-truck drives on a highway.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA2X0FlcmlhbF90cmFja2luZ19jYW1lcmFfc2hvdC5fQV93aGl0ZV9zZW1pLXRydWNrX2RyXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA2X0FlcmlhbF90cmFja2luZ19jYW1lcmFfc2hvdC5fQV93aGl0ZV9zZW1pLXRydWNrX2RyXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_9",
    "filename": "vid_107_A_woman_is_holding_a_clear_wine_glass_partly_fille_42.mp4",
    "caption": "A woman is holding a clear wine glass partly filled with a burgundy-colored wine. Facing forward, the woman smiles, she raises the glass with her left hand and takes a small sip.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA3X0Ffd29tYW5faXNfaG9sZGluZ19hX2NsZWFyX3dpbmVfZ2xhc3NfcGFydGx5X2ZpbGxlXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA3X0Ffd29tYW5faXNfaG9sZGluZ19hX2NsZWFyX3dpbmVfZ2xhc3NfcGFydGx5X2ZpbGxlXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_10",
    "filename": "vid_108_A_man_works_on_a_piece_of_wood_in_a_workroom._He_h_42.mp4",
    "caption": "A man works on a piece of wood in a workroom. He holds a shiny silver chisel with a wooden handle in his right hand.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA4X0FfbWFuX3dvcmtzX29uX2FfcGllY2Vfb2Zfd29vZF9pbl9hX3dvcmtyb29tLl9IZV9oXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA4X0FfbWFuX3dvcmtzX29uX2FfcGllY2Vfb2Zfd29vZF9pbl9hX3dvcmtyb29tLl9IZV9oXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_11",
    "filename": "vid_109_Sliced_green_apples_are_tossed_in_a_brown_liquid.__42.mp4",
    "caption": "Sliced green apples are tossed in a brown liquid. The apples are cut into thick slices and have shiny green skins with some light-colored speckling. They begin to rotate clockwise, flying out in every direction as the light amber liquid splashes and swirls behind them.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTA5X1NsaWNlZF9ncmVlbl9hcHBsZXNfYXJlX3Rvc3NlZF9pbl9hX2Jyb3duX2xpcXVpZC5fXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTA5X1NsaWNlZF9ncmVlbl9hcHBsZXNfYXJlX3Rvc3NlZF9pbl9hX2Jyb3duX2xpcXVpZC5fXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_12",
    "filename": "vid_10_A_roulette_wheel_in_a_dimly_lit_room_or_casino_flo_42.mp4",
    "caption": "A roulette wheel in a dimly lit room or casino floor. In the center of the wheel, there's a small white ball that appears to be spinning rapidly as it moves around the track. The ball spins around the wheel, and the wheel rotates counterclockwise.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTBfQV9yb3VsZXR0ZV93aGVlbF9pbl9hX2RpbWx5X2xpdF9yb29tX29yX2Nhc2lub19mbG9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTBfQV9yb3VsZXR0ZV93aGVlbF9pbl9hX2RpbWx5X2xpdF9yb29tX29yX2Nhc2lub19mbG9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_13",
    "filename": "vid_110_A_baboon_eats_a_mango._42.mp4",
    "caption": "A baboon eats a mango.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTEwX0FfYmFib29uX2VhdHNfYV9tYW5nby5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTEwX0FfYmFib29uX2VhdHNfYV9tYW5nby5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_14",
    "filename": "vid_111_A_young_woman_vapes_in_the_living_room._The_woman__42.mp4",
    "caption": "A young woman vapes in the living room. The woman exhales the thick, billowing smoke.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTExX0FfeW91bmdfd29tYW5fdmFwZXNfaW5fdGhlX2xpdmluZ19yb29tLl9UaGVfd29tYW5fXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTExX0FfeW91bmdfd29tYW5fdmFwZXNfaW5fdGhlX2xpdmluZ19yb29tLl9UaGVfd29tYW5fXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_15",
    "filename": "vid_112_A_woman_performing_an_aerial_hoop_trick._The_woman_42.mp4",
    "caption": "A woman performing an aerial hoop trick. The woman hangs from a black aerial hoop attached to the ceiling by a rope. In the initial frame, she has her legs wrapped around the hoop and her arms extended outward, holding onto the hoop with both hands. Her body is twisted, looking up towards the ceiling, with her shadow cast on the white wall behind her. As the video progresses, she continues to hang from the hoop, her body twisted in various positions, her arms and legs wrapped around the hoop as she performs the aerial trick. The background remains the same, with shadows from the aerial hoop and the woman's body on the white wall.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTEyX0Ffd29tYW5fcGVyZm9ybWluZ19hbl9hZXJpYWxfaG9vcF90cmljay5fVGhlX3dvbWFuXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTEyX0Ffd29tYW5fcGVyZm9ybWluZ19hbl9hZXJpYWxfaG9vcF90cmljay5fVGhlX3dvbWFuXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_16",
    "filename": "vid_113_A_brunette_woman_doing_some_acrobatic_elements_on__42.mp4",
    "caption": "A brunette woman doing some acrobatic elements on aerial hoop outdoors.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTEzX0FfYnJ1bmV0dGVfd29tYW5fZG9pbmdfc29tZV9hY3JvYmF0aWNfZWxlbWVudHNfb25fXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTEzX0FfYnJ1bmV0dGVfd29tYW5fZG9pbmdfc29tZV9hY3JvYmF0aWNfZWxlbWVudHNfb25fXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_17",
    "filename": "vid_114_A_woman,_with_long_brown_hair_and_wearing_a_black__42.mp4",
    "caption": "A woman, with long brown hair and wearing a black top and gray bottoms, climbs on a pole with her right leg wrapped around it and her left arm extended upward. The background is a white wall with a mirror reflecting the woman's images.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE0X0Ffd29tYW4lMkNfd2l0aF9sb25nX2Jyb3duX2hhaXJfYW5kX3dlYXJpbmdfYV9ibGFja19fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE0X0Ffd29tYW4lMkNfd2l0aF9sb25nX2Jyb3duX2hhaXJfYW5kX3dlYXJpbmdfYV9ibGFja19fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_18",
    "filename": "vid_115_A_woman_dancing_in_a_gym._The_woman_is_spinning_ar_42.mp4",
    "caption": "A woman dancing in a gym. The woman is spinning around repeatedly.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE1X0Ffd29tYW5fZGFuY2luZ19pbl9hX2d5bS5fVGhlX3dvbWFuX2lzX3NwaW5uaW5nX2FyXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE1X0Ffd29tYW5fZGFuY2luZ19pbl9hX2d5bS5fVGhlX3dvbWFuX2lzX3NwaW5uaW5nX2FyXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_19",
    "filename": "vid_116_A_group_of_duck_are_walking_in_a_row,_one_after_th_42.mp4",
    "caption": "A group of duck are walking in a row, one after the other. The background is a Japanese temple.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE2X0FfZ3JvdXBfb2ZfZHVja19hcmVfd2Fsa2luZ19pbl9hX3JvdyUyQ19vbmVfYWZ0ZXJfdGhfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE2X0FfZ3JvdXBfb2ZfZHVja19hcmVfd2Fsa2luZ19pbl9hX3JvdyUyQ19vbmVfYWZ0ZXJfdGhfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_20",
    "filename": "vid_117_Arc_camera_shot._A_young_woman_doing_stretches_on__42.mp4",
    "caption": "Arc camera shot. A young woman doing stretches on a beach.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE3X0FyY19jYW1lcmFfc2hvdC5fQV95b3VuZ193b21hbl9kb2luZ19zdHJldGNoZXNfb25fXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE3X0FyY19jYW1lcmFfc2hvdC5fQV95b3VuZ193b21hbl9kb2luZ19zdHJldGNoZXNfb25fXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_21",
    "filename": "vid_118_A_woman_walking_through_a_field_of_beautiful_sunfl_42.mp4",
    "caption": "A woman walking through a field of beautiful sunflowers. She spins counterclockwise and laughs. A field of shoulder-length sunflowers grow in the background, with trees on the horizon stretching up towards a cloudy sky.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE4X0Ffd29tYW5fd2Fsa2luZ190aHJvdWdoX2FfZmllbGRfb2ZfYmVhdXRpZnVsX3N1bmZsXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE4X0Ffd29tYW5fd2Fsa2luZ190aHJvdWdoX2FfZmllbGRfb2ZfYmVhdXRpZnVsX3N1bmZsXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_22",
    "filename": "vid_119_Arc_camera_shot._A_man_playing_the_guitar._42.mp4",
    "caption": "Arc camera shot. A man playing the guitar.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTE5X0FyY19jYW1lcmFfc2hvdC5fQV9tYW5fcGxheWluZ190aGVfZ3VpdGFyLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTE5X0FyY19jYW1lcmFfc2hvdC5fQV9tYW5fcGxheWluZ190aGVfZ3VpdGFyLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_23",
    "filename": "vid_11_A_series_of_colorful_balloons_floating_in_mid-air,_42.mp4",
    "caption": "A series of colorful balloons floating in mid-air, creating a festive and celebratory atmosphere.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTFfQV9zZXJpZXNfb2ZfY29sb3JmdWxfYmFsbG9vbnNfZmxvYXRpbmdfaW5fbWlkLWFpciUyQ180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTFfQV9zZXJpZXNfb2ZfY29sb3JmdWxfYmFsbG9vbnNfZmxvYXRpbmdfaW5fbWlkLWFpciUyQ180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_24",
    "filename": "vid_120_A_boy_blowing_out_candles_on_a_birthday_cake._42.mp4",
    "caption": "A boy blowing out candles on a birthday cake.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTIwX0FfYm95X2Jsb3dpbmdfb3V0X2NhbmRsZXNfb25fYV9iaXJ0aGRheV9jYWtlLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTIwX0FfYm95X2Jsb3dpbmdfb3V0X2NhbmRsZXNfb25fYV9iaXJ0aGRheV9jYWtlLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_25",
    "filename": "vid_121_A_cheetah_running_in_the_Savannah._42.mp4",
    "caption": "A cheetah running in the Savannah.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTIxX0FfY2hlZXRhaF9ydW5uaW5nX2luX3RoZV9TYXZhbm5haC5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTIxX0FfY2hlZXRhaF9ydW5uaW5nX2luX3RoZV9TYXZhbm5haC5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_26",
    "filename": "vid_122_Tracking_shot._A_golden_retriever_runs_through_a_g_42.mp4",
    "caption": "Tracking shot. A golden retriever runs through a grassy park. The dog’s ears flop up and down with each bounding step, and its tongue hangs out to one side. A frisbee flies into view from the left, and the dog leaps into the air to catch it. A group of people in the background claps and cheers.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTIyX1RyYWNraW5nX3Nob3QuX0FfZ29sZGVuX3JldHJpZXZlcl9ydW5zX3Rocm91Z2hfYV9nXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTIyX1RyYWNraW5nX3Nob3QuX0FfZ29sZGVuX3JldHJpZXZlcl9ydW5zX3Rocm91Z2hfYV9nXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_27",
    "filename": "vid_123_A_young_girl_skips_down_a_quiet_suburban_street_li_42.mp4",
    "caption": "A young girl skips down a quiet suburban street lined with trees. She has light brown skin and long, wavy black hair tied back with a red ribbon. The girl wears a white t-shirt, a denim skirt, and bright yellow sneakers. Her arms swing loosely as she skips",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTIzX0FfeW91bmdfZ2lybF9za2lwc19kb3duX2FfcXVpZXRfc3VidXJiYW5fc3RyZWV0X2xpXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTIzX0FfeW91bmdfZ2lybF9za2lwc19kb3duX2FfcXVpZXRfc3VidXJiYW5fc3RyZWV0X2xpXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_28",
    "filename": "vid_124_A_woman_doing_sit-ups_at_a_gym._42.mp4",
    "caption": "A woman doing sit-ups at a gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTI0X0Ffd29tYW5fZG9pbmdfc2l0LXVwc19hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTI0X0Ffd29tYW5fZG9pbmdfc2l0LXVwc19hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_29",
    "filename": "vid_125_A_child_riding_his_bicycle_on_a_dirt_path._The_bac_42.mp4",
    "caption": "A child riding his bicycle on a dirt path. The background is a dirt path lined with trees on either side.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTI1X0FfY2hpbGRfcmlkaW5nX2hpc19iaWN5Y2xlX29uX2FfZGlydF9wYXRoLl9UaGVfYmFjXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTI1X0FfY2hpbGRfcmlkaW5nX2hpc19iaWN5Y2xlX29uX2FfZGlydF9wYXRoLl9UaGVfYmFjXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_30",
    "filename": "vid_126_A_runner_moves_at_full_speed_along_a_suburban_side_42.mp4",
    "caption": "A runner moves at full speed along a suburban sidewalk. The background is rows of houses and trees passing by in a blur.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTI2X0FfcnVubmVyX21vdmVzX2F0X2Z1bGxfc3BlZWRfYWxvbmdfYV9zdWJ1cmJhbl9zaWRlXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTI2X0FfcnVubmVyX21vdmVzX2F0X2Z1bGxfc3BlZWRfYWxvbmdfYV9zdWJ1cmJhbl9zaWRlXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_31",
    "filename": "vid_127_A_brown_bear_walks_in_a_grassy_field._42.mp4",
    "caption": "A brown bear walks in a grassy field.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTI3X0FfYnJvd25fYmVhcl93YWxrc19pbl9hX2dyYXNzeV9maWVsZC5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTI3X0FfYnJvd25fYmVhcl93YWxrc19pbl9hX2dyYXNzeV9maWVsZC5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_32",
    "filename": "vid_12_A_young_woman_engaging_in_a_boxing_workout._She_is_42.mp4",
    "caption": "A young woman engaging in a boxing workout. She is wearing red boxing gloves and a white t-shirt, and has long blonde hair. In the first frame, she is standing in front of a black punching bag, with her right arm extended and her left arm bent, ready to punch the bag. She appears focused and determined. In the second frame, she has moved to the left of the bag and is looking towards the right side of the image. She continues to punch the bag with her right arm extended and her left arm bent. In the final frame, she is still standing to the left of the bag and is looking towards the right side of the image. She is still wearing her red boxing gloves and white t-shirt, and her long blonde hair is visible. The background of  a blue wall with a window on the left and a doorway on the right, as well as two black objects hanging from the ceiling. Throughout the video, the woman is intensely focused on her workout, punching the bag with precision and skill.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTJfQV95b3VuZ193b21hbl9lbmdhZ2luZ19pbl9hX2JveGluZ193b3Jrb3V0Ll9TaGVfaXNfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTJfQV95b3VuZ193b21hbl9lbmdhZ2luZ19pbl9hX2JveGluZ193b3Jrb3V0Ll9TaGVfaXNfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_33",
    "filename": "vid_13_A_man_performing_a_handstand_on_a_wooden_deck_over_42.mp4",
    "caption": "A man performing a handstand on a wooden deck overlooking a green lake surrounded by trees.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTNfQV9tYW5fcGVyZm9ybWluZ19hX2hhbmRzdGFuZF9vbl9hX3dvb2Rlbl9kZWNrX292ZXJfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTNfQV9tYW5fcGVyZm9ybWluZ19hX2hhbmRzdGFuZF9vbl9hX3dvb2Rlbl9kZWNrX292ZXJfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_34",
    "filename": "vid_14_A_young_man_performing_a_cartwheel_on_a_gray_surfa_42.mp4",
    "caption": "A young man performing a cartwheel on a gray surface. He is dressed in orange pants, a black t-shirt, and white sneakers. As he executes the cartwheel, his right arm is extended upward, and his left arm is bent at the elbow, reaching down to the ground. His right leg is extended behind him, while his left leg is bent at the knee, pointing towards the camera. The background is a featureless gray wall. The mans energy and focus are evident as he completes the cartwheel, showcasing his athleticism and coordination.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTRfQV95b3VuZ19tYW5fcGVyZm9ybWluZ19hX2NhcnR3aGVlbF9vbl9hX2dyYXlfc3VyZmFfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTRfQV95b3VuZ19tYW5fcGVyZm9ybWluZ19hX2NhcnR3aGVlbF9vbl9hX2dyYXlfc3VyZmFfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_35",
    "filename": "vid_15_A_woman_performing_an_intricate_dance_on_stage,_il_42.mp4",
    "caption": "A woman performing an intricate dance on stage, illuminated by a single spotlight in the first frame. She is dressed in a long black dress and a wide-brimmed hat, with her arms raised above her head. The woman dance Argentine flamenco dance.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTVfQV93b21hbl9wZXJmb3JtaW5nX2FuX2ludHJpY2F0ZV9kYW5jZV9vbl9zdGFnZSUyQ19pbF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTVfQV93b21hbl9wZXJmb3JtaW5nX2FuX2ludHJpY2F0ZV9kYW5jZV9vbl9zdGFnZSUyQ19pbF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_36",
    "filename": "vid_16_A_woman_doing_a_headstand_on_a_beach._42.mp4",
    "caption": "A woman doing a headstand on a beach.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTZfQV93b21hbl9kb2luZ19hX2hlYWRzdGFuZF9vbl9hX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTZfQV93b21hbl9kb2luZ19hX2hlYWRzdGFuZF9vbl9hX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_37",
    "filename": "vid_17_A_woman_engaging_in_a_challenging_workout_routine,_42.mp4",
    "caption": "A woman engaging in a challenging workout routine, performing pull-ups on green bars.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTdfQV93b21hbl9lbmdhZ2luZ19pbl9hX2NoYWxsZW5naW5nX3dvcmtvdXRfcm91dGluZSUyQ180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTdfQV93b21hbl9lbmdhZ2luZ19pbl9hX2NoYWxsZW5naW5nX3dvcmtvdXRfcm91dGluZSUyQ180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_38",
    "filename": "vid_18_Two_ibexes_navigating_a_rocky_hillside._They_are_w_42.mp4",
    "caption": "Two ibexes navigating a rocky hillside. They are walking down a steep slope covered in small rocks and dirt. In the background, there are more rocks and some greenery visible through an opening in the rocks.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMThfVHdvX2liZXhlc19uYXZpZ2F0aW5nX2Ffcm9ja3lfaGlsbHNpZGUuX1RoZXlfYXJlX3dfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMThfVHdvX2liZXhlc19uYXZpZ2F0aW5nX2Ffcm9ja3lfaGlsbHNpZGUuX1RoZXlfYXJlX3dfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_39",
    "filename": "vid_19_A_close-up_of_a_runner's_legs_as_they_sprint_throu_42.mp4",
    "caption": "A close-up of a runner's legs as they sprint through a crowded city street, dodging pedestrians and street vendors, with the sounds of the city all around.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMTlfQV9jbG9zZS11cF9vZl9hX3J1bm5lciUyN3NfbGVnc19hc190aGV5X3NwcmludF90aHJvdV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMTlfQV9jbG9zZS11cF9vZl9hX3J1bm5lciUyN3NfbGVnc19hc190aGV5X3NwcmludF90aHJvdV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_40",
    "filename": "vid_1_Young_adult_female_performs_an_air_gymnastic_show__42.mp4",
    "caption": "Young adult female performs an air gymnastic show on circus arena, holding ring in hand, making twine exercise, spin around",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMV9Zb3VuZ19hZHVsdF9mZW1hbGVfcGVyZm9ybXNfYW5fYWlyX2d5bW5hc3RpY19zaG93X180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMV9Zb3VuZ19hZHVsdF9mZW1hbGVfcGVyZm9ybXNfYW5fYWlyX2d5bW5hc3RpY19zaG93X180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_41",
    "filename": "vid_20_Athletic_man_doing_gymnastics_elements_on_horizont_42.mp4",
    "caption": "Athletic man doing gymnastics elements on horizontal bar in city park. Male sportsmen perform strength exercises outdoors.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjBfQXRobGV0aWNfbWFuX2RvaW5nX2d5bW5hc3RpY3NfZWxlbWVudHNfb25faG9yaXpvbnRfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjBfQXRobGV0aWNfbWFuX2RvaW5nX2d5bW5hc3RpY3NfZWxlbWVudHNfb25faG9yaXpvbnRfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_42",
    "filename": "vid_21_A_small_dog_playing_with_a_red_ball_on_a_hardwood__42.mp4",
    "caption": "A small dog playing with a red ball on a hardwood floor.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjFfQV9zbWFsbF9kb2dfcGxheWluZ193aXRoX2FfcmVkX2JhbGxfb25fYV9oYXJkd29vZF9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjFfQV9zbWFsbF9kb2dfcGxheWluZ193aXRoX2FfcmVkX2JhbGxfb25fYV9oYXJkd29vZF9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_43",
    "filename": "vid_22_A_woman_engaging_in_a_lively_trampoline_workout._T_42.mp4",
    "caption": "A woman engaging in a lively trampoline workout. The woman jumps and exercises on the trampoline. The background is a room with white walls and a white ceiling, and there are two large windows on the left side of the wall, and a mirror on the right side reflecting the womans image.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjJfQV93b21hbl9lbmdhZ2luZ19pbl9hX2xpdmVseV90cmFtcG9saW5lX3dvcmtvdXQuX1RfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjJfQV93b21hbl9lbmdhZ2luZ19pbl9hX2xpdmVseV90cmFtcG9saW5lX3dvcmtvdXQuX1RfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_44",
    "filename": "vid_23_A_white_kitten_playing_with_a_ball._42.mp4",
    "caption": "A white kitten playing with a ball.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjNfQV93aGl0ZV9raXR0ZW5fcGxheWluZ193aXRoX2FfYmFsbC5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjNfQV93aGl0ZV9raXR0ZW5fcGxheWluZ193aXRoX2FfYmFsbC5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_45",
    "filename": "vid_24_A_slow-motion_shot_captures_a_runner's_legs_as_the_42.mp4",
    "caption": "A slow-motion shot captures a runner's legs as they dash through a busy intersection, dodging cars and pedestrians, the city life bustling around them.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjRfQV9zbG93LW1vdGlvbl9zaG90X2NhcHR1cmVzX2FfcnVubmVyJTI3c19sZWdzX2FzX3RoZV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjRfQV9zbG93LW1vdGlvbl9zaG90X2NhcHR1cmVzX2FfcnVubmVyJTI3c19sZWdzX2FzX3RoZV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_46",
    "filename": "vid_25_A_young_girl_playing_basketball_in_a_red_brick_wal_42.mp4",
    "caption": "A young girl playing basketball in a red brick wall background. The girl, with fair skin and long blonde hair, is wearing a green jacket and has her left arm up to throw the ball. In the mid-frame, the girl is still playing basketball, with her right hand holding the ball in front of her face. The ground is dark gray cement with some patches of grass growing through it. As the video progresses, the girl is seen playing near some grassy areas on the ground.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjVfQV95b3VuZ19naXJsX3BsYXlpbmdfYmFza2V0YmFsbF9pbl9hX3JlZF9icmlja193YWxfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjVfQV95b3VuZ19naXJsX3BsYXlpbmdfYmFza2V0YmFsbF9pbl9hX3JlZF9icmlja193YWxfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_47",
    "filename": "vid_26_A_basketball_game_in_progress,_with_two_players_re_42.mp4",
    "caption": "A basketball game in progress, with two players reaching up to grab the ball as it spills out of the net. The player on the left has his hand outstretched, while the player on the right has both hands raised high. The ball is just above their fingertips, indicating that they are both trying to grab it simultaneously. The background of the image is blurred, but it appears to be a gymnasium or sports arena, with fluorescent lights illuminating the scene. As the video progresses, the players continue to jump and stretch to gain possession of the ball, their movements becoming more urgent and intense. The ball flies back and forth between them, with neither player able to secure it. In the final frame, the ball is still in mid-air, the players hands reaching up to grab it as the video ends.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjZfQV9iYXNrZXRiYWxsX2dhbWVfaW5fcHJvZ3Jlc3MlMkNfd2l0aF90d29fcGxheWVyc19yZV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjZfQV9iYXNrZXRiYWxsX2dhbWVfaW5fcHJvZ3Jlc3MlMkNfd2l0aF90d29fcGxheWVyc19yZV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_48",
    "filename": "vid_27_A_group_of_basketballs_floating_in_mid-air_in_slow_42.mp4",
    "caption": "A group of basketballs floating in mid-air in slow motion, with a larger ball on the left and two smaller balls on either side in the initial frame. Overall, the video captures the dynamic and energetic movement of basketballs as they float and bounce through space.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjdfQV9ncm91cF9vZl9iYXNrZXRiYWxsc19mbG9hdGluZ19pbl9taWQtYWlyX2luX3Nsb3dfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjdfQV9ncm91cF9vZl9iYXNrZXRiYWxsc19mbG9hdGluZ19pbl9taWQtYWlyX2luX3Nsb3dfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_49",
    "filename": "vid_28_A_dog_playing_with_an_orange_ball_with_blue_stripe_42.mp4",
    "caption": "A dog playing with an orange ball with blue stripes. The dog picks up the ball and holds it in its mouth, conveying a sense of playfulness and energy. Throughout the video, the dog is seen playing with the ball, capturing the joy and excitement of the moment.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjhfQV9kb2dfcGxheWluZ193aXRoX2FuX29yYW5nZV9iYWxsX3dpdGhfYmx1ZV9zdHJpcGVfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjhfQV9kb2dfcGxheWluZ193aXRoX2FuX29yYW5nZV9iYWxsX3dpdGhfYmx1ZV9zdHJpcGVfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_50",
    "filename": "vid_29_A_woman_doing_acrobatic_exercises_on_a_pole_in_the_42.mp4",
    "caption": "A woman doing acrobatic exercises on a pole in the gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMjlfQV93b21hbl9kb2luZ19hY3JvYmF0aWNfZXhlcmNpc2VzX29uX2FfcG9sZV9pbl90aGVfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMjlfQV93b21hbl9kb2luZ19hY3JvYmF0aWNfZXhlcmNpc2VzX29uX2FfcG9sZV9pbl90aGVfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_51",
    "filename": "vid_2_A_woman_enjoying_the_fun_of_hula_hooping._42.mp4",
    "caption": "A woman enjoying the fun of hula hooping.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMl9BX3dvbWFuX2Vuam95aW5nX3RoZV9mdW5fb2ZfaHVsYV9ob29waW5nLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMl9BX3dvbWFuX2Vuam95aW5nX3RoZV9mdW5fb2ZfaHVsYV9ob29waW5nLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_52",
    "filename": "vid_30_A_golden_retriever_playing_fetch_on_a_grassy_field_42.mp4",
    "caption": "A golden retriever playing fetch on a grassy field. The dog is running with a frisbee in its mouth, its fur waving in the wind.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzBfQV9nb2xkZW5fcmV0cmlldmVyX3BsYXlpbmdfZmV0Y2hfb25fYV9ncmFzc3lfZmllbGRfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzBfQV9nb2xkZW5fcmV0cmlldmVyX3BsYXlpbmdfZmV0Y2hfb25fYV9ncmFzc3lfZmllbGRfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_53",
    "filename": "vid_31_A_brightly_colored_ball_spins_rapidly_on_a_flat_su_42.mp4",
    "caption": "A brightly colored ball spins rapidly on a flat surface, its patterns blurring as it twirls in place.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzFfQV9icmlnaHRseV9jb2xvcmVkX2JhbGxfc3BpbnNfcmFwaWRseV9vbl9hX2ZsYXRfc3VfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzFfQV9icmlnaHRseV9jb2xvcmVkX2JhbGxfc3BpbnNfcmFwaWRseV9vbl9hX2ZsYXRfc3VfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_54",
    "filename": "vid_32_A_basketball_spins_on_a_player's_fingertip,_mainta_42.mp4",
    "caption": "A basketball spins on a player's fingertip, maintaining balance while gradually slowing down.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzJfQV9iYXNrZXRiYWxsX3NwaW5zX29uX2FfcGxheWVyJTI3c19maW5nZXJ0aXAlMkNfbWFpbnRhXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzJfQV9iYXNrZXRiYWxsX3NwaW5zX29uX2FfcGxheWVyJTI3c19maW5nZXJ0aXAlMkNfbWFpbnRhXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_55",
    "filename": "vid_33_A_person_jogs_along_a_forest_trail_at_dawn,_their__42.mp4",
    "caption": "A person jogs along a forest trail at dawn, their feet kicking up dirt with every stride, the sunlight filtering through the trees casting long shadows on the path.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzNfQV9wZXJzb25fam9nc19hbG9uZ19hX2ZvcmVzdF90cmFpbF9hdF9kYXduJTJDX3RoZWlyX180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzNfQV9wZXJzb25fam9nc19hbG9uZ19hX2ZvcmVzdF90cmFpbF9hdF9kYXduJTJDX3RoZWlyX180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_56",
    "filename": "vid_34_A_child_jumps_up_and_down_in_place,_their_feet_lea_42.mp4",
    "caption": "A child jumps up and down in place, their feet leaving the ground briefly before landing again.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzRfQV9jaGlsZF9qdW1wc191cF9hbmRfZG93bl9pbl9wbGFjZSUyQ190aGVpcl9mZWV0X2xlYV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzRfQV9jaGlsZF9qdW1wc191cF9hbmRfZG93bl9pbl9wbGFjZSUyQ190aGVpcl9mZWV0X2xlYV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_57",
    "filename": "vid_35_A_person_lifts_one_knee_high_in_a_marching_motion,_42.mp4",
    "caption": "A person lifts one knee high in a marching motion, then places their foot back down and repeats with the other leg.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzVfQV9wZXJzb25fbGlmdHNfb25lX2tuZWVfaGlnaF9pbl9hX21hcmNoaW5nX21vdGlvbiUyQ180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzVfQV9wZXJzb25fbGlmdHNfb25lX2tuZWVfaGlnaF9pbl9hX21hcmNoaW5nX21vdGlvbiUyQ180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_58",
    "filename": "vid_36_Professional_cyclist_training_indoors_on_a_station_42.mp4",
    "caption": "Professional cyclist training indoors on a stationary bike trainer.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzZfUHJvZmVzc2lvbmFsX2N5Y2xpc3RfdHJhaW5pbmdfaW5kb29yc19vbl9hX3N0YXRpb25fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzZfUHJvZmVzc2lvbmFsX2N5Y2xpc3RfdHJhaW5pbmdfaW5kb29yc19vbl9hX3N0YXRpb25fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_59",
    "filename": "vid_37_Young_Adult_Male_Doing_Handstand_on_the_beach._42.mp4",
    "caption": "Young Adult Male Doing Handstand on the beach.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzdfWW91bmdfQWR1bHRfTWFsZV9Eb2luZ19IYW5kc3RhbmRfb25fdGhlX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzdfWW91bmdfQWR1bHRfTWFsZV9Eb2luZ19IYW5kc3RhbmRfb25fdGhlX2JlYWNoLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_60",
    "filename": "vid_38_A_man_jumping_in_a_pool._42.mp4",
    "caption": "A man jumping in a pool.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzhfQV9tYW5fanVtcGluZ19pbl9hX3Bvb2wuXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzhfQV9tYW5fanVtcGluZ19pbl9hX3Bvb2wuXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_61",
    "filename": "vid_39_A_man_doing_push-ups_on_a_ledge_overlooking_a_body_42.mp4",
    "caption": "A man doing push-ups on a ledge overlooking a body of water. The man appears to be doing a push-up, with his head down.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfMzlfQV9tYW5fZG9pbmdfcHVzaC11cHNfb25fYV9sZWRnZV9vdmVybG9va2luZ19hX2JvZHlfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfMzlfQV9tYW5fZG9pbmdfcHVzaC11cHNfb25fYV9sZWRnZV9vdmVybG9va2luZ19hX2JvZHlfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_62",
    "filename": "vid_3_Modern_urban_street_ballet_dancer_performing_acrob_42.mp4",
    "caption": "Modern urban street ballet dancer performing acrobatics and jumps.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfM19Nb2Rlcm5fdXJiYW5fc3RyZWV0X2JhbGxldF9kYW5jZXJfcGVyZm9ybWluZ19hY3JvYl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfM19Nb2Rlcm5fdXJiYW5fc3RyZWV0X2JhbGxldF9kYW5jZXJfcGVyZm9ybWluZ19hY3JvYl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_63",
    "filename": "vid_40_A_man_enjoying_a_leisurely_bike_ride_along_a_road__42.mp4",
    "caption": "A man enjoying a leisurely bike ride along a road next to a body of water during a sunset. As he pedals, he looks down at his front wheel, seemingly focused on his ride. The background features a large body of water, with a gray wall along the left side of the road in the mid-frame caption.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDBfQV9tYW5fZW5qb3lpbmdfYV9sZWlzdXJlbHlfYmlrZV9yaWRlX2Fsb25nX2Ffcm9hZF9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDBfQV9tYW5fZW5qb3lpbmdfYV9sZWlzdXJlbHlfYmlrZV9yaWRlX2Fsb25nX2Ffcm9hZF9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_64",
    "filename": "vid_41_close_up_shot_of_the_feet_of_a_woman_exercising_on_42.mp4",
    "caption": "close up shot of the feet of a woman exercising on a cardio fitness machine in a fitness club. As the video progresses, the legs continue to pedal the bike in a smooth, consistent motion.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDFfY2xvc2VfdXBfc2hvdF9vZl90aGVfZmVldF9vZl9hX3dvbWFuX2V4ZXJjaXNpbmdfb25fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDFfY2xvc2VfdXBfc2hvdF9vZl90aGVfZmVldF9vZl9hX3dvbWFuX2V4ZXJjaXNpbmdfb25fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_65",
    "filename": "vid_42_A_woman_engaging_in_an_intense_workout_on_a_statio_42.mp4",
    "caption": "A woman engaging in an intense workout on a stationary bike while monitoring her progress on a screen.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDJfQV93b21hbl9lbmdhZ2luZ19pbl9hbl9pbnRlbnNlX3dvcmtvdXRfb25fYV9zdGF0aW9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDJfQV93b21hbl9lbmdhZ2luZ19pbl9hbl9pbnRlbnNlX3dvcmtvdXRfb25fYV9zdGF0aW9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_66",
    "filename": "vid_43_A_woman_running_along_a_river_with_a_city_skyline__42.mp4",
    "caption": "A woman running along a river with a city skyline in the background.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDNfQV93b21hbl9ydW5uaW5nX2Fsb25nX2Ffcml2ZXJfd2l0aF9hX2NpdHlfc2t5bGluZV9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDNfQV93b21hbl9ydW5uaW5nX2Fsb25nX2Ffcml2ZXJfd2l0aF9hX2NpdHlfc2t5bGluZV9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_67",
    "filename": "vid_44_A_skier_walking_up_a_snowy_hill_with_their_skis_on_42.mp4",
    "caption": "A skier walking up a snowy hill with their skis on their back and ski poles in hand.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDRfQV9za2llcl93YWxraW5nX3VwX2Ffc25vd3lfaGlsbF93aXRoX3RoZWlyX3NraXNfb25fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDRfQV9za2llcl93YWxraW5nX3VwX2Ffc25vd3lfaGlsbF93aXRoX3RoZWlyX3NraXNfb25fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_68",
    "filename": "vid_45_A_woman_running_through_a_grassy_area,_wearing_a_b_42.mp4",
    "caption": "A woman running through a grassy area, wearing a black tank top, gray and white leggings, and white sneakers. She is initially running on a dirt path, surrounded by trees with green leaves. As she continues to run, the scenery changes to a park, and her leggings change to a blue and white pattern. She is still running on a dirt path, surrounded by trees and green grass. The video captures her journey as she runs through the grassy area, enjoying the outdoors and the beauty of nature.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDVfQV93b21hbl9ydW5uaW5nX3Rocm91Z2hfYV9ncmFzc3lfYXJlYSUyQ193ZWFyaW5nX2FfYl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDVfQV93b21hbl9ydW5uaW5nX3Rocm91Z2hfYV9ncmFzc3lfYXJlYSUyQ193ZWFyaW5nX2FfYl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_69",
    "filename": "vid_46_A_young_girl_coloring_at_her_desk._42.mp4",
    "caption": "A young girl coloring at her desk.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDZfQV95b3VuZ19naXJsX2NvbG9yaW5nX2F0X2hlcl9kZXNrLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDZfQV95b3VuZ19naXJsX2NvbG9yaW5nX2F0X2hlcl9kZXNrLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_70",
    "filename": "vid_47_Tracking_camera_shot._A_kangaroo_hops_swiftly_acro_42.mp4",
    "caption": "Tracking camera shot. A kangaroo hops swiftly across an open grassy plain.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDdfVHJhY2tpbmdfY2FtZXJhX3Nob3QuX0Ffa2FuZ2Fyb29faG9wc19zd2lmdGx5X2Fjcm9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDdfVHJhY2tpbmdfY2FtZXJhX3Nob3QuX0Ffa2FuZ2Fyb29faG9wc19zd2lmdGx5X2Fjcm9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_71",
    "filename": "vid_48_A_close-up_of_a_jogger's_feet_as_they_run_along_a__42.mp4",
    "caption": "A close-up of a jogger's feet as they run along a rocky coastal path, their shoes gripping the uneven surface, with the ocean waves crashing below.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDhfQV9jbG9zZS11cF9vZl9hX2pvZ2dlciUyN3NfZmVldF9hc190aGV5X3J1bl9hbG9uZ19hX180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDhfQV9jbG9zZS11cF9vZl9hX2pvZ2dlciUyN3NfZmVldF9hc190aGV5X3J1bl9hbG9uZ19hX180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_72",
    "filename": "vid_49_A_person's_hands_as_they_shape_and_mold_clay_on_a__42.mp4",
    "caption": "A person's hands as they shape and mold clay on a pottery wheel. The hands are covered in brown clay and are visible from the elbows down, with the forearms resting on top of a large yellow pottery wheel.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNDlfQV9wZXJzb24lMjdzX2hhbmRzX2FzX3RoZXlfc2hhcGVfYW5kX21vbGRfY2xheV9vbl9hX180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNDlfQV9wZXJzb24lMjdzX2hhbmRzX2FzX3RoZXlfc2hhcGVfYW5kX21vbGRfY2xheV9vbl9hX180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_73",
    "filename": "vid_4_A_woman_doing_a_pirouette_in_an_empty_dance_studio_42.mp4",
    "caption": "A woman doing a pirouette in an empty dance studio.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNF9BX3dvbWFuX2RvaW5nX2FfcGlyb3VldHRlX2luX2FuX2VtcHR5X2RhbmNlX3N0dWRpb180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNF9BX3dvbWFuX2RvaW5nX2FfcGlyb3VldHRlX2luX2FuX2VtcHR5X2RhbmNlX3N0dWRpb180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_74",
    "filename": "vid_50_A_conveyor_belt_pouring_out_a_large_amount_of_smal_42.mp4",
    "caption": "A conveyor belt pouring out a large amount of small, brown objects into a pile on the ground. The objects being poured are falling from the conveyor belt in a steady stream, forming a large pile on the ground below. In the background, the sky is bright blue and cloudless, providing a stark contrast to the darker colors of the conveyor belt and the pile of objects.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTBfQV9jb252ZXlvcl9iZWx0X3BvdXJpbmdfb3V0X2FfbGFyZ2VfYW1vdW50X29mX3NtYWxfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTBfQV9jb252ZXlvcl9iZWx0X3BvdXJpbmdfb3V0X2FfbGFyZ2VfYW1vdW50X29mX3NtYWxfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_75",
    "filename": "vid_51_A_3d_rendering_of_coins_and_small_objects_floating_42.mp4",
    "caption": "A 3d rendering of coins and small objects floating against a black background. The coins are gold, silver, bronze, and copper, with various denominations and sizes. Some have a shiny finish, while others are matte or tarnished. The scene is chaotic and dynamic, with the objects seemingly flying around in all directions. As the video progresses, the coins and objects tumble and spin, creating a sense of movement and energy. By the end, the screen is filled with white objects of various shapes and sizes, suggesting that something exciting is happening.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTFfQV8zZF9yZW5kZXJpbmdfb2ZfY29pbnNfYW5kX3NtYWxsX29iamVjdHNfZmxvYXRpbmdfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTFfQV8zZF9yZW5kZXJpbmdfb2ZfY29pbnNfYW5kX3NtYWxsX29iamVjdHNfZmxvYXRpbmdfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_76",
    "filename": "vid_52_A_puppy_runs_through_a_grassy_field._42.mp4",
    "caption": "A puppy runs through a grassy field.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTJfQV9wdXBweV9ydW5zX3Rocm91Z2hfYV9ncmFzc3lfZmllbGQuXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTJfQV9wdXBweV9ydW5zX3Rocm91Z2hfYV9ncmFzc3lfZmllbGQuXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_77",
    "filename": "vid_53_A_cinematic_shot_of_a_person_walking_along_a_quiet_42.mp4",
    "caption": "A cinematic shot of a person walking along a quiet country road, their feet crunching on the gravel with every step, fields of wheat swaying in the breeze on either side.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTNfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX2Fsb25nX2FfcXVpZXRfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTNfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX2Fsb25nX2FfcXVpZXRfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_78",
    "filename": "vid_54_A_washing_machine_undergoing_a_full_cycle._It_begi_42.mp4",
    "caption": "A washing machine undergoing a full cycle. It begins with a top-down view of the machine filled with water and white soap suds, with two black rubber seals on either side of the stainless steel drum. The video progresses to show the drum spinning, with the suds becoming more agitated and the seals moving along with the drums motion.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTRfQV93YXNoaW5nX21hY2hpbmVfdW5kZXJnb2luZ19hX2Z1bGxfY3ljbGUuX0l0X2JlZ2lfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTRfQV93YXNoaW5nX21hY2hpbmVfdW5kZXJnb2luZ19hX2Z1bGxfY3ljbGUuX0l0X2JlZ2lfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_79",
    "filename": "vid_55_Sweet_Cherries_on_Stems_Colliding_and_Splashing_Wa_42.mp4",
    "caption": "Sweet Cherries on Stems Colliding and Splashing Water Droplets",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTVfU3dlZXRfQ2hlcnJpZXNfb25fU3RlbXNfQ29sbGlkaW5nX2FuZF9TcGxhc2hpbmdfV2FfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTVfU3dlZXRfQ2hlcnJpZXNfb25fU3RlbXNfQ29sbGlkaW5nX2FuZF9TcGxhc2hpbmdfV2FfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_80",
    "filename": "vid_56_A_cinematic_shot_of_a_person_jogging_along_a_river_42.mp4",
    "caption": "A cinematic shot of a person jogging along a riverside path, their feet rhythmically tapping against the ground, the river flowing gently beside them.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTZfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl9qb2dnaW5nX2Fsb25nX2Ffcml2ZXJfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTZfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl9qb2dnaW5nX2Fsb25nX2Ffcml2ZXJfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_81",
    "filename": "vid_57_A_green_helicopter_taking_off_from_an_airport_runw_42.mp4",
    "caption": "A green helicopter taking off from an airport runway.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTdfQV9ncmVlbl9oZWxpY29wdGVyX3Rha2luZ19vZmZfZnJvbV9hbl9haXJwb3J0X3J1bndfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTdfQV9ncmVlbl9oZWxpY29wdGVyX3Rha2luZ19vZmZfZnJvbV9hbl9haXJwb3J0X3J1bndfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_82",
    "filename": "vid_58_A_hand_holding_a_yellow_fidget_spinner._The_hand_i_42.mp4",
    "caption": "A hand holding a yellow fidget spinner. The hand is fair-skinned and holds the bright yellow fidget spinner with silver bearings. The background is blurred and appears to be trees against a blue sky. The video captures the subtle movements of the hand as it spins the fidget spinner, creating a soothing and mesmerizing visual effect. As the video progresses, the hand continues to hold the fidget spinner, showcasing its smooth and satisfying motion. The background remains blurred, adding a sense of tranquility to the scene. Overall, the video is a calming and enjoyable display of the simple pleasure of fidget spinning.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNThfQV9oYW5kX2hvbGRpbmdfYV95ZWxsb3dfZmlkZ2V0X3NwaW5uZXIuX1RoZV9oYW5kX2lfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNThfQV9oYW5kX2hvbGRpbmdfYV95ZWxsb3dfZmlkZ2V0X3NwaW5uZXIuX1RoZV9oYW5kX2lfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_83",
    "filename": "vid_59_A_windmill_spinning_in_a_green_field._42.mp4",
    "caption": "A windmill spinning in a green field.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNTlfQV93aW5kbWlsbF9zcGlubmluZ19pbl9hX2dyZWVuX2ZpZWxkLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNTlfQV93aW5kbWlsbF9zcGlubmluZ19pbl9hX2dyZWVuX2ZpZWxkLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_84",
    "filename": "vid_5_A_woman_dancing_hip_hop,_street_dancing_in_the_stu_42.mp4",
    "caption": "A woman dancing hip hop, street dancing in the studio. Slow motion.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNV9BX3dvbWFuX2RhbmNpbmdfaGlwX2hvcCUyQ19zdHJlZXRfZGFuY2luZ19pbl90aGVfc3R1XzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNV9BX3dvbWFuX2RhbmNpbmdfaGlwX2hvcCUyQ19zdHJlZXRfZGFuY2luZ19pbl90aGVfc3R1XzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_85",
    "filename": "vid_60_A_bicycle_wheel_spins_forward,_moving_in_a_circula_42.mp4",
    "caption": "A bicycle wheel spins forward, moving in a circular motion while keeping balance.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjBfQV9iaWN5Y2xlX3doZWVsX3NwaW5zX2ZvcndhcmQlMkNfbW92aW5nX2luX2FfY2lyY3VsYV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjBfQV9iaWN5Y2xlX3doZWVsX3NwaW5zX2ZvcndhcmQlMkNfbW92aW5nX2luX2FfY2lyY3VsYV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_86",
    "filename": "vid_61_A_waterwheel_turns_as_water_flows_over_it,_the_pad_42.mp4",
    "caption": "A waterwheel turns as water flows over it, the paddles rotating consistently.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjFfQV93YXRlcndoZWVsX3R1cm5zX2FzX3dhdGVyX2Zsb3dzX292ZXJfaXQlMkNfdGhlX3BhZF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjFfQV93YXRlcndoZWVsX3R1cm5zX2FzX3dhdGVyX2Zsb3dzX292ZXJfaXQlMkNfdGhlX3BhZF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_87",
    "filename": "vid_62_A_close-up_of_a_person's_legs_as_they_walk_through_42.mp4",
    "caption": "A close-up of a person's legs as they walk through a sun-dappled forest, the light playing off their shoes as they navigate the uneven terrain.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjJfQV9jbG9zZS11cF9vZl9hX3BlcnNvbiUyN3NfbGVnc19hc190aGV5X3dhbGtfdGhyb3VnaF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjJfQV9jbG9zZS11cF9vZl9hX3BlcnNvbiUyN3NfbGVnc19hc190aGV5X3dhbGtfdGhyb3VnaF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_88",
    "filename": "vid_63_A_man_riding_a_mountain_bike_on_a_dirt_trail._42.mp4",
    "caption": "A man riding a mountain bike on a dirt trail.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjNfQV9tYW5fcmlkaW5nX2FfbW91bnRhaW5fYmlrZV9vbl9hX2RpcnRfdHJhaWwuXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjNfQV9tYW5fcmlkaW5nX2FfbW91bnRhaW5fYmlrZV9vbl9hX2RpcnRfdHJhaWwuXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_89",
    "filename": "vid_64_A_child’s_toy_top_spins_on_a_smooth_surface,_rotat_42.mp4",
    "caption": "A child’s toy top spins on a smooth surface, rotating without stopping.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjRfQV9jaGlsZCVFMiU4MCU5OXNfdG95X3RvcF9zcGluc19vbl9hX3Ntb290aF9zdXJmYWNlJTJDX3JvdGF0XzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjRfQV9jaGlsZCVFMiU4MCU5OXNfdG95X3RvcF9zcGluc19vbl9hX3Ntb290aF9zdXJmYWNlJTJDX3JvdGF0XzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_90",
    "filename": "vid_65_A_basketball_spins_on_a_player's_fingertip,_showca_42.mp4",
    "caption": "A basketball spins on a player's fingertip, showcasing balance and skill.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjVfQV9iYXNrZXRiYWxsX3NwaW5zX29uX2FfcGxheWVyJTI3c19maW5nZXJ0aXAlMkNfc2hvd2NhXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjVfQV9iYXNrZXRiYWxsX3NwaW5zX29uX2FfcGxheWVyJTI3c19maW5nZXJ0aXAlMkNfc2hvd2NhXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_91",
    "filename": "vid_66_A_jellyfish_swimming_in_shallow_water._The_jellyfi_42.mp4",
    "caption": "A jellyfish swimming in shallow water. The jellyfish has a translucent body with a distinctive pattern of white circles and lines. It appears to be swimming just below the surface of the water, which is dark and murky due to the presence of algae or other aquatic plants.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjZfQV9qZWxseWZpc2hfc3dpbW1pbmdfaW5fc2hhbGxvd193YXRlci5fVGhlX2plbGx5ZmlfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjZfQV9qZWxseWZpc2hfc3dpbW1pbmdfaW5fc2hhbGxvd193YXRlci5fVGhlX2plbGx5ZmlfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_92",
    "filename": "vid_67_A_cinematic_shot_of_a_person_walking_along_a_cobbl_42.mp4",
    "caption": "A cinematic shot of a person walking along a cobblestone street in a historic town, their feet making a rhythmic tap on the stones as they move.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjdfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX2Fsb25nX2FfY29iYmxfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjdfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX2Fsb25nX2FfY29iYmxfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_93",
    "filename": "vid_68_A_group_of_horses_grazing_in_a_grassy_field_behind_42.mp4",
    "caption": "A group of horses grazing in a grassy field behind a black wooden fence",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjhfQV9ncm91cF9vZl9ob3JzZXNfZ3JhemluZ19pbl9hX2dyYXNzeV9maWVsZF9iZWhpbmRfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjhfQV9ncm91cF9vZl9ob3JzZXNfZ3JhemluZ19pbl9hX2dyYXNzeV9maWVsZF9iZWhpbmRfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_94",
    "filename": "vid_69_A_fish_swims_forward_in_a_steady_line,_its_tail_sw_42.mp4",
    "caption": "A fish swims forward in a steady line, its tail swaying side to side as it propels itself.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNjlfQV9maXNoX3N3aW1zX2ZvcndhcmRfaW5fYV9zdGVhZHlfbGluZSUyQ19pdHNfdGFpbF9zd180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNjlfQV9maXNoX3N3aW1zX2ZvcndhcmRfaW5fYV9zdGVhZHlfbGluZSUyQ19pdHNfdGFpbF9zd180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_95",
    "filename": "vid_6_A_man_performing_a_backflip._Slow_motion._42.mp4",
    "caption": "A man performing a backflip. Slow motion.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNl9BX21hbl9wZXJmb3JtaW5nX2FfYmFja2ZsaXAuX1Nsb3dfbW90aW9uLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNl9BX21hbl9wZXJmb3JtaW5nX2FfYmFja2ZsaXAuX1Nsb3dfbW90aW9uLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_96",
    "filename": "vid_70_A_penguin_waddles_in_a_straight_line,_shifting_fro_42.mp4",
    "caption": "A penguin waddles in a straight line, shifting from one foot to the other.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzBfQV9wZW5ndWluX3dhZGRsZXNfaW5fYV9zdHJhaWdodF9saW5lJTJDX3NoaWZ0aW5nX2Zyb180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzBfQV9wZW5ndWluX3dhZGRsZXNfaW5fYV9zdHJhaWdodF9saW5lJTJDX3NoaWZ0aW5nX2Zyb180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_97",
    "filename": "vid_71_A_man_is_jumping_rope_on_the_sandy_beach,_with_wav_42.mp4",
    "caption": "A man is jumping rope on the sandy beach, with waves crashing in the background.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzFfQV9tYW5faXNfanVtcGluZ19yb3BlX29uX3RoZV9zYW5keV9iZWFjaCUyQ193aXRoX3dhdl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzFfQV9tYW5faXNfanVtcGluZ19yb3BlX29uX3RoZV9zYW5keV9iZWFjaCUyQ193aXRoX3dhdl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_98",
    "filename": "vid_72_A_man_enjoying_water_skiing_on_a_brown_river_with__42.mp4",
    "caption": "A man enjoying water skiing on a brown river with a green shore and lily pads in the background. Water sprays up from underneath him as he skis across the surface of the lake.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzJfQV9tYW5fZW5qb3lpbmdfd2F0ZXJfc2tpaW5nX29uX2FfYnJvd25fcml2ZXJfd2l0aF9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzJfQV9tYW5fZW5qb3lpbmdfd2F0ZXJfc2tpaW5nX29uX2FfYnJvd25fcml2ZXJfd2l0aF9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_99",
    "filename": "vid_73_A_man_is_swimming_in_a_clear_blue_pool,_enjoying_t_42.mp4",
    "caption": "A man is swimming in a clear blue pool, enjoying the cool water and the freedom of movement in the pool. As he continues to swim, he glides gracefully through the water, his arms and legs moving in a smooth and coordinated rhythm.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzNfQV9tYW5faXNfc3dpbW1pbmdfaW5fYV9jbGVhcl9ibHVlX3Bvb2wlMkNfZW5qb3lpbmdfdF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzNfQV9tYW5faXNfc3dpbW1pbmdfaW5fYV9jbGVhcl9ibHVlX3Bvb2wlMkNfZW5qb3lpbmdfdF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_100",
    "filename": "vid_74_A_kid_running_in_the_mountains_of_Campo_Imperatore_42.mp4",
    "caption": "A kid running in the mountains of Campo Imperatore, Italy, at the sunset. He is wearing a red polo shirt, blue jeans, and brown shoes. As he runs, he passes by some white rocks on the ground.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzRfQV9raWRfcnVubmluZ19pbl90aGVfbW91bnRhaW5zX29mX0NhbXBvX0ltcGVyYXRvcmVfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzRfQV9raWRfcnVubmluZ19pbl90aGVfbW91bnRhaW5zX29mX0NhbXBvX0ltcGVyYXRvcmVfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_101",
    "filename": "vid_75_A_woman_doing_push-up_exercise_on_a_beach_at_sunse_42.mp4",
    "caption": "A woman doing push-up exercise on a beach at sunset.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzVfQV93b21hbl9kb2luZ19wdXNoLXVwX2V4ZXJjaXNlX29uX2FfYmVhY2hfYXRfc3Vuc2VfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzVfQV93b21hbl9kb2luZ19wdXNoLXVwX2V4ZXJjaXNlX29uX2FfYmVhY2hfYXRfc3Vuc2VfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_102",
    "filename": "vid_76_A_woman_is_shown_running_through_a_field,_with_tal_42.mp4",
    "caption": "A woman is shown running through a field, with tall grass and wildflowers all around her. She is a fair-skinned woman with long, red hair, wearing a black t-shirt and leggings, and listening to music on her phone. In the background, there are trees and more fields of greenery.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzZfQV93b21hbl9pc19zaG93bl9ydW5uaW5nX3Rocm91Z2hfYV9maWVsZCUyQ193aXRoX3RhbF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzZfQV93b21hbl9pc19zaG93bl9ydW5uaW5nX3Rocm91Z2hfYV9maWVsZCUyQ193aXRoX3RhbF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_103",
    "filename": "vid_77_A_man_exercising_with_battle_ropes_at_a_gym._42.mp4",
    "caption": "A man exercising with battle ropes at a gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzdfQV9tYW5fZXhlcmNpc2luZ193aXRoX2JhdHRsZV9yb3Blc19hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzdfQV9tYW5fZXhlcmNpc2luZ193aXRoX2JhdHRsZV9yb3Blc19hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_104",
    "filename": "vid_78_A_person_engaging_in_a_boxing_workout_at_a_gym._42.mp4",
    "caption": "A person engaging in a boxing workout at a gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzhfQV9wZXJzb25fZW5nYWdpbmdfaW5fYV9ib3hpbmdfd29ya291dF9hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzhfQV9wZXJzb25fZW5nYWdpbmdfaW5fYV9ib3hpbmdfd29ya291dF9hdF9hX2d5bS5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_105",
    "filename": "vid_79_A_dark_gray_horse_running_in_an_enclosed_corral._I_42.mp4",
    "caption": "A dark gray horse running in an enclosed corral. It is running towards the camera.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfNzlfQV9kYXJrX2dyYXlfaG9yc2VfcnVubmluZ19pbl9hbl9lbmNsb3NlZF9jb3JyYWwuX0lfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfNzlfQV9kYXJrX2dyYXlfaG9yc2VfcnVubmluZ19pbl9hbl9lbmNsb3NlZF9jb3JyYWwuX0lfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_106",
    "filename": "vid_7_A_young_woman_practicing_boxing_in_a_gym._42.mp4",
    "caption": "A young woman practicing boxing in a gym.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfN19BX3lvdW5nX3dvbWFuX3ByYWN0aWNpbmdfYm94aW5nX2luX2FfZ3ltLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfN19BX3lvdW5nX3dvbWFuX3ByYWN0aWNpbmdfYm94aW5nX2luX2FfZ3ltLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_107",
    "filename": "vid_80_A_close-up_of_a_runner's_legs_as_they_dash_up_a_fl_42.mp4",
    "caption": "A close-up of a runner's legs as they dash up a flight of stairs in a city park, their feet hitting each step with precision and power.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODBfQV9jbG9zZS11cF9vZl9hX3J1bm5lciUyN3NfbGVnc19hc190aGV5X2Rhc2hfdXBfYV9mbF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODBfQV9jbG9zZS11cF9vZl9hX3J1bm5lciUyN3NfbGVnc19hc190aGV5X2Rhc2hfdXBfYV9mbF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_108",
    "filename": "vid_81_A_man_is_swimming__in_the_ocean._In_the_background_42.mp4",
    "caption": "A man is swimming  in the ocean. In the background, the sky is hazy and overexposed, with the sun shining brightly above the horizon. As the video progresses, the man continues to swim, his arms moving rhythmically through the water.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODFfQV9tYW5faXNfc3dpbW1pbmdfX2luX3RoZV9vY2Vhbi5fSW5fdGhlX2JhY2tncm91bmRfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODFfQV9tYW5faXNfc3dpbW1pbmdfX2luX3RoZV9vY2Vhbi5fSW5fdGhlX2JhY2tncm91bmRfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_109",
    "filename": "vid_82_A_herd_of_white_cows_walking_down_a_dirt_path._The_42.mp4",
    "caption": "A herd of white cows walking down a dirt path. The cows are all facing forward and walking towards the right side of the image. The background is blurry but appears to be a field or pasture.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODJfQV9oZXJkX29mX3doaXRlX2Nvd3Nfd2Fsa2luZ19kb3duX2FfZGlydF9wYXRoLl9UaGVfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODJfQV9oZXJkX29mX3doaXRlX2Nvd3Nfd2Fsa2luZ19kb3duX2FfZGlydF9wYXRoLl9UaGVfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_110",
    "filename": "vid_83_A_person_jogs_along_a_trail_in_a_dense_forest,_the_42.mp4",
    "caption": "A person jogs along a trail in a dense forest, their legs pumping as they navigate the roots and rocks that dot the path.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODNfQV9wZXJzb25fam9nc19hbG9uZ19hX3RyYWlsX2luX2FfZGVuc2VfZm9yZXN0JTJDX3RoZV80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODNfQV9wZXJzb25fam9nc19hbG9uZ19hX3RyYWlsX2luX2FfZGVuc2VfZm9yZXN0JTJDX3RoZV80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_111",
    "filename": "vid_84_A_young_woman_dances_in_the_night_bustle_against_t_42.mp4",
    "caption": "A young woman dances in the night bustle against the backdrop of a glowing fanfare.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODRfQV95b3VuZ193b21hbl9kYW5jZXNfaW5fdGhlX25pZ2h0X2J1c3RsZV9hZ2FpbnN0X3RfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODRfQV95b3VuZ193b21hbl9kYW5jZXNfaW5fdGhlX25pZ2h0X2J1c3RsZV9hZ2FpbnN0X3RfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_112",
    "filename": "vid_85_A_man_is_walking_down_the_street_while_pushing_a_t_42.mp4",
    "caption": "A man is walking down the street while pushing a trash can. The man, wearing a red t-shirt, blue jeans, and brown sandals, pushes the black trash can on wheels.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODVfQV9tYW5faXNfd2Fsa2luZ19kb3duX3RoZV9zdHJlZXRfd2hpbGVfcHVzaGluZ19hX3RfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODVfQV9tYW5faXNfd2Fsa2luZ19kb3duX3RoZV9zdHJlZXRfd2hpbGVfcHVzaGluZ19hX3RfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_113",
    "filename": "vid_86_A_man_enjoying_a_mountain_biking_adventure_through_42.mp4",
    "caption": "A man enjoying a mountain biking adventure through a forest. He is seen riding a black and white mountain bike down a dirt path, with his back to the camera.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODZfQV9tYW5fZW5qb3lpbmdfYV9tb3VudGFpbl9iaWtpbmdfYWR2ZW50dXJlX3Rocm91Z2hfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODZfQV9tYW5fZW5qb3lpbmdfYV9tb3VudGFpbl9iaWtpbmdfYWR2ZW50dXJlX3Rocm91Z2hfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_114",
    "filename": "vid_87_Women's_legs_walk_into_the_sea_with_waves._42.mp4",
    "caption": "Women's legs walk into the sea with waves.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODdfV29tZW4lMjdzX2xlZ3Nfd2Fsa19pbnRvX3RoZV9zZWFfd2l0aF93YXZlcy5fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODdfV29tZW4lMjdzX2xlZ3Nfd2Fsa19pbnRvX3RoZV9zZWFfd2l0aF93YXZlcy5fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_115",
    "filename": "vid_88_A_young_man_walking_on_a_treadmill._He_is_wearing__42.mp4",
    "caption": "A young man walking on a treadmill. He is wearing a white tank top and red shorts, and has his hands on the sides of the machine as he runs.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODhfQV95b3VuZ19tYW5fd2Fsa2luZ19vbl9hX3RyZWFkbWlsbC5fSGVfaXNfd2VhcmluZ19fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODhfQV95b3VuZ19tYW5fd2Fsa2luZ19vbl9hX3RyZWFkbWlsbC5fSGVfaXNfd2VhcmluZ19fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_116",
    "filename": "vid_89_Closeup_of_feet_of_a_professional_soccer_player_tr_42.mp4",
    "caption": "Closeup of feet of a professional soccer player training with ball on stadium field with artificial turf.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfODlfQ2xvc2V1cF9vZl9mZWV0X29mX2FfcHJvZmVzc2lvbmFsX3NvY2Nlcl9wbGF5ZXJfdHJfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfODlfQ2xvc2V1cF9vZl9mZWV0X29mX2FfcHJvZmVzc2lvbmFsX3NvY2Nlcl9wbGF5ZXJfdHJfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_117",
    "filename": "vid_8_A_close-up_of_a_runner's_legs_as_they_dash_through_42.mp4",
    "caption": "A close-up of a runner's legs as they dash through a rainstorm, their shoes splashing through puddles as they push forward with determination.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOF9BX2Nsb3NlLXVwX29mX2FfcnVubmVyJTI3c19sZWdzX2FzX3RoZXlfZGFzaF90aHJvdWdoXzQyLm1wND9hbHQ9bWVkaWE=",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOF9BX2Nsb3NlLXVwX29mX2FfcnVubmVyJTI3c19sZWdzX2FzX3RoZXlfZGFzaF90aHJvdWdoXzQyLm1wND9hbHQ9bWVkaWE="
  },
  {
    "id": "pair_118",
    "filename": "vid_90_A_helicopter_flying_over_a_forest._The_helicopter__42.mp4",
    "caption": "A helicopter flying over a forest. The helicopter is black and has two large rotor blades on top. It is flying low to the ground, with its nose pointing slightly upwards.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTBfQV9oZWxpY29wdGVyX2ZseWluZ19vdmVyX2FfZm9yZXN0Ll9UaGVfaGVsaWNvcHRlcl9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTBfQV9oZWxpY29wdGVyX2ZseWluZ19vdmVyX2FfZm9yZXN0Ll9UaGVfaGVsaWNvcHRlcl9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_119",
    "filename": "vid_91_A_close-up_of_a_person's_feet_as_they_walk_through_42.mp4",
    "caption": "A close-up of a person's feet as they walk through a field of wildflowers, their shoes brushing against the blooms with each step.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTFfQV9jbG9zZS11cF9vZl9hX3BlcnNvbiUyN3NfZmVldF9hc190aGV5X3dhbGtfdGhyb3VnaF80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTFfQV9jbG9zZS11cF9vZl9hX3BlcnNvbiUyN3NfZmVldF9hc190aGV5X3dhbGtfdGhyb3VnaF80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_120",
    "filename": "vid_92_A_man_is_playing_basketball,_dribbling_the_ball_an_42.mp4",
    "caption": "A man is playing basketball, dribbling the ball and making shots.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTJfQV9tYW5faXNfcGxheWluZ19iYXNrZXRiYWxsJTJDX2RyaWJibGluZ190aGVfYmFsbF9hbl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTJfQV9tYW5faXNfcGxheWluZ19iYXNrZXRiYWxsJTJDX2RyaWJibGluZ190aGVfYmFsbF9hbl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_121",
    "filename": "vid_93_A_giraffe_running_through_an_open_field._The_backg_42.mp4",
    "caption": "A giraffe running through an open field. The background is a bright blue sky with fluffy white clouds.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTNfQV9naXJhZmZlX3J1bm5pbmdfdGhyb3VnaF9hbl9vcGVuX2ZpZWxkLl9UaGVfYmFja2dfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTNfQV9naXJhZmZlX3J1bm5pbmdfdGhyb3VnaF9hbl9vcGVuX2ZpZWxkLl9UaGVfYmFja2dfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_122",
    "filename": "vid_94_A_person_jogs_along_a_city_waterfront,_their_legs__42.mp4",
    "caption": "A person jogs along a city waterfront, their legs moving steadily as the sun sets, casting a warm glow over the water and the buildings behind them.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTRfQV9wZXJzb25fam9nc19hbG9uZ19hX2NpdHlfd2F0ZXJmcm9udCUyQ190aGVpcl9sZWdzX180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTRfQV9wZXJzb25fam9nc19hbG9uZ19hX2NpdHlfd2F0ZXJmcm9udCUyQ190aGVpcl9sZWdzX180Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_123",
    "filename": "vid_95_A_woman_is_doing_push-ups_on_a_mat_in_the_studio._42.mp4",
    "caption": "A woman is doing push-ups on a mat in the studio.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTVfQV93b21hbl9pc19kb2luZ19wdXNoLXVwc19vbl9hX21hdF9pbl90aGVfc3R1ZGlvLl80Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTVfQV93b21hbl9pc19kb2luZ19wdXNoLXVwc19vbl9hX21hdF9pbl90aGVfc3R1ZGlvLl80Mi5tcDQ/YWx0PW1lZGlh"
  },
  {
    "id": "pair_124",
    "filename": "vid_96_Two_dancers_perform_on_a_stage._The_man_stands_beh_42.mp4",
    "caption": "Two dancers perform on a stage. The man stands behind the woman with his left arm is lifted over his head and the other is stretched to the right. The woman lets go of the man's right hand, swinging her leg to the left and performing a pirouette. She spins four times and ends up facing the man.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTZfVHdvX2RhbmNlcnNfcGVyZm9ybV9vbl9hX3N0YWdlLl9UaGVfbWFuX3N0YW5kc19iZWhfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTZfVHdvX2RhbmNlcnNfcGVyZm9ybV9vbl9hX3N0YWdlLl9UaGVfbWFuX3N0YW5kc19iZWhfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_125",
    "filename": "vid_97_A_woman_drinks_from_a_water_bottle_in_a_forest._Th_42.mp4",
    "caption": "A woman drinks from a water bottle in a forest. The woman has fair skin and brown hair. She is wearing a black jacket and black and white gloves.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTdfQV93b21hbl9kcmlua3NfZnJvbV9hX3dhdGVyX2JvdHRsZV9pbl9hX2ZvcmVzdC5fVGhfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTdfQV93b21hbl9kcmlua3NfZnJvbV9hX3dhdGVyX2JvdHRsZV9pbl9hX2ZvcmVzdC5fVGhfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_126",
    "filename": "vid_98_Tracking_camera_shot._A_polar_bear_walks_across_a__42.mp4",
    "caption": "Tracking camera shot. A polar bear walks across a snowy landscape. It looks curiously around as it plods through the snow. The background is a snowy landscape with footprints visible in the snow. Sunlight shines from overhead and casts the bear's shadow on the snow.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOThfVHJhY2tpbmdfY2FtZXJhX3Nob3QuX0FfcG9sYXJfYmVhcl93YWxrc19hY3Jvc3NfYV9fNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOThfVHJhY2tpbmdfY2FtZXJhX3Nob3QuX0FfcG9sYXJfYmVhcl93YWxrc19hY3Jvc3NfYV9fNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_127",
    "filename": "vid_99_A_cinematic_shot_of_a_person_walking_through_a_des_42.mp4",
    "caption": "A cinematic shot of a person walking through a desert at midday, their legs moving slowly but steadily across the sand dunes, with heat waves distorting the distant horizon.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOTlfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX3Rocm91Z2hfYV9kZXNfNDIubXA0P2FsdD1tZWRpYQ==",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOTlfQV9jaW5lbWF0aWNfc2hvdF9vZl9hX3BlcnNvbl93YWxraW5nX3Rocm91Z2hfYV9kZXNfNDIubXA0P2FsdD1tZWRpYQ=="
  },
  {
    "id": "pair_128",
    "filename": "vid_9_A_close-up_view_of_a_spiral_object_with_a_glowing__42.mp4",
    "caption": "A close-up view of a spiral object with a glowing center. The object appears to be made of metal and has a shiny, reflective surface. . This light creates a series of concentric circles around the objects circumference, which are visible due to the reflection of the light off the metal surface.",
    "v1": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjElMkZ2aWRfOV9BX2Nsb3NlLXVwX3ZpZXdfb2ZfYV9zcGlyYWxfb2JqZWN0X3dpdGhfYV9nbG93aW5nX180Mi5tcDQ/YWx0PW1lZGlh",
    "v2": "aHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi91c2VyLXN0dWR5LWM1NjdlLmZpcmViYXNlc3RvcmFnZS5hcHAvby9IdW55dWFuJTJGdjIlMkZ2aWRfOV9BX2Nsb3NlLXVwX3ZpZXdfb2ZfYV9zcGlyYWxfb2JqZWN0X3dpdGhfYV9nbG93aW5nX180Mi5tcDQ/YWx0PW1lZGlh"
  }
];
